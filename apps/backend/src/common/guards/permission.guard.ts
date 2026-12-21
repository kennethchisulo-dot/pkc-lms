import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const permission = this.reflector.get<string>(
      'permission',
      context.getHandler(),
    );

    if (!permission) {
      return true; // No permission required
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('User not found');
    }

    // Check if user has permission through roles
    const hasPermission = this.checkPermission(user, permission);

    if (!hasPermission) {
      throw new ForbiddenException(`Permission '${permission}' required`);
    }

    return true;
  }

  private checkPermission(user: any, requiredPermission: string): boolean {
    // For Phase 1B: basic implementation
    // Check if user is managing partner (all permissions)
    if (user.roles?.some((ur: any) => ur.role?.code === 'managing_partner')) {
      return true;
    }

    // Check direct permissions
    if (user.roles?.some((ur: any) =>
      ur.role?.permissions?.some((rp: any) =>
        rp.permission?.code === requiredPermission,
      ),
    )) {
      return true;
    }

    return false;
  }
}
