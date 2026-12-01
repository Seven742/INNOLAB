import { queryOne, update, remove, logActivity } from '@/lib/db';
import { success, error, notFound, badRequest } from '@/lib/api-helpers';
import { requireAuth } from '@/lib/auth';
import { ROLES } from '@/lib/permissions';
import bcrypt from 'bcryptjs';

const VALID_ROLES = Object.values(ROLES);

export async function PUT(request, { params }) {
  try {
    const { user, errorResponse } = await requireAuth('users:manage');
    if (errorResponse) return errorResponse;

    const { id } = await params;
    const targetId = parseInt(id, 10);
    const body = await request.json();

    const existing = await queryOne('SELECT * FROM users WHERE id = ?', [targetId]);
    if (!existing) return notFound('User not found');

    const nextRole = body.role !== undefined && VALID_ROLES.includes(body.role) ? body.role : existing.role;
    const nextActive = body.is_active !== undefined ? Boolean(body.is_active) : Boolean(existing.is_active);

    if (targetId === 1 && (!nextActive || nextRole !== ROLES.ADMIN)) {
      return badRequest('Cannot deactivate or downgrade the primary administrator account');
    }
    if (targetId === Number(user.id) && (!nextActive || nextRole !== ROLES.ADMIN)) {
      return badRequest('Cannot deactivate or remove admin access from your own account');
    }

    const updated = {
      full_name: body.full_name !== undefined ? body.full_name.trim() : existing.full_name,
      role: nextRole,
      department: body.department !== undefined ? body.department : existing.department,
      phone: body.phone !== undefined ? body.phone : existing.phone,
      is_active: nextActive,
    };

    if (body.password && body.password.trim().length >= 6) {
      updated.password_hash = await bcrypt.hash(body.password.trim(), 10);
    }

    await update('users', updated, 'id = ?', [targetId]);
    await logActivity(user.id, 'updated', 'user', targetId, updated.full_name, `Updated user details (role: ${updated.role})`);

    delete updated.password_hash;
    return success({ id: targetId, ...updated });
  } catch (err) {
    return error('Failed to update user: ' + err.message);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, errorResponse } = await requireAuth('users:delete');
    if (errorResponse) return errorResponse;

    const { id } = await params;
    const targetId = parseInt(id, 10);
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get('mode') || 'delete';

    const existing = await queryOne('SELECT id, full_name, email FROM users WHERE id = ?', [targetId]);
    if (!existing) return notFound('User not found');

    if (targetId === 1) {
      return badRequest('Cannot delete or deactivate the main administrator account');
    }
    if (targetId === Number(user.id)) {
      return badRequest('Cannot delete or deactivate your own account');
    }

    if (mode === 'deactivate') {
      await update('users', { is_active: false }, 'id = ?', [targetId]);
      await logActivity(user.id, 'deactivated', 'user', targetId, existing.full_name, `Deactivated user account (${existing.email})`);
      return success({ message: 'User deactivated successfully' });
    }

    await remove('users', 'id = ?', [targetId]);
    await logActivity(user.id, 'deleted', 'user', targetId, existing.full_name, `Deleted user account (${existing.email})`);

    return success({ message: 'User deleted permanently' });
  } catch (err) {
    return error('Failed to delete user: ' + err.message);
  }
}

