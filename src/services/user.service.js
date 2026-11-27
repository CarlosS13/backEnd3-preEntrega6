import userRepository from "../repositories/user.repository.js";
import {
  ConflictError,
  NotFoundError,
  ValidationError,
} from "../errors/AppError.js";
import { ERROR_CODES } from "../errors/errorDictionary.js";
import { USER_ROLES, USER_STATUS } from "../utils/constants.js";
import logger from "../config/logger.js";

class UserService {
  async listUsers() {
    return userRepository.findAll();
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      logger.warning(`Usuario no encontrado con id=${id}`);
      throw new NotFoundError(ERROR_CODES.USER_NOT_FOUND, "Usuario no encontrado");
    }
    return user;
  }

  async createUser(payload) {
    const { name, email, role } = payload;

    if (!name || !email) {
      logger.warning("Intento de crear usuario sin name o email");
      throw new ValidationError("name y email son obligatorios");
    }

    const resolvedRole = role || USER_ROLES.USER;
    if (!Object.values(USER_ROLES).includes(resolvedRole)) {
      logger.warning(`Rol inválido al crear usuario: role=${resolvedRole}`);
      throw new ValidationError(
        `Rol inválido. Valores permitidos: ${Object.values(USER_ROLES).join(", ")}`,
        null,
        ERROR_CODES.INVALID_ROLE
      );
    }

    const existing = await userRepository.findByEmail(email);
    if (existing) {
      logger.warning(`Conflicto al crear usuario: email duplicado ${email}`);
      throw new ConflictError("El email ya está registrado");
    }

    const created = await userRepository.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role: resolvedRole,
      status: USER_STATUS.ACTIVE,
    });
    logger.info(`Usuario creado: id=${created._id}, role=${created.role}`);
    return created;
  }

  async updateRole(id, role) {
    if (!Object.values(USER_ROLES).includes(role)) {
      logger.warning(`Rol inválido al actualizar usuario id=${id}: role=${role}`);
      throw new ValidationError(
        `Rol inválido. Valores permitidos: ${Object.values(USER_ROLES).join(", ")}`,
        null,
        ERROR_CODES.INVALID_ROLE
      );
    }

    await this.getUserById(id);
    const updated = await userRepository.updateById(id, { role });
    logger.info(`Rol actualizado para usuario id=${id} -> ${role}`);
    return updated;
  }
}

export default new UserService();