import productRepository from "../repositories/product.repository.js";
import {
  ConflictError,
  NotFoundError,
  ValidationError,
} from "../errors/AppError.js";
import { ERROR_CODES } from "../errors/errorDictionary.js";
import { PRODUCT_STATUS } from "../utils/constants.js";
import logger from "../config/logger.js";

class ProductService {
  async listProducts() {
    return productRepository.findAll();
  }

  async getProductById(id) {
    const product = await productRepository.findById(id);
    if (!product) {
      logger.warning(`Producto no encontrado con id=${id}`);
      throw new NotFoundError(
        ERROR_CODES.PRODUCT_NOT_FOUND,
        "Producto no encontrado"
      );
    }
    return product;
  }

  async createProduct(payload) {
    const { name, sku, price, stock = 0, status } = payload;

    if (!name || !sku || price === undefined) {
      logger.warning("Intento de crear producto con campos obligatorios faltantes");
      throw new ValidationError("name, sku y price son obligatorios");
    }
    if (Number(price) < 0 || Number(stock) < 0) {
      logger.warning(`Valores negativos al crear producto: price=${price}, stock=${stock}`);
      throw new ValidationError("price y stock no pueden ser negativos");
    }

    const existingSku = await productRepository.findBySku(sku);
    if (existingSku) {
      logger.warning(`Conflicto al crear producto: SKU duplicado ${sku.toUpperCase()}`);
      throw new ConflictError(
        `Ya existe un producto con SKU ${sku.toUpperCase()}`
      );
    }

    const normalizedStock = Number(stock);
    const resolvedStatus =
      normalizedStock === 0
        ? PRODUCT_STATUS.OUT_OF_STOCK
        : status || PRODUCT_STATUS.ACTIVE;

    const created = await productRepository.create({
      name: name.trim(),
      sku: sku.trim().toUpperCase(),
      price: Number(price),
      stock: normalizedStock,
      status: resolvedStatus,
    });
    logger.info(`Producto creado: id=${created._id}, sku=${created.sku}`);
    return created;
  }

  async updateProduct(id, payload) {
    const current = await this.getProductById(id);
    const updates = { ...payload };

    if (updates.price !== undefined && Number(updates.price) < 0) {
      logger.warning(`Precio negativo al actualizar producto id=${id}: price=${updates.price}`);
      throw new ValidationError("El precio no puede ser negativo");
    }

    if (updates.stock !== undefined) {
      const nextStock = Number(updates.stock);
      if (nextStock < 0) {
        logger.warning(`Stock negativo al actualizar producto id=${id}: stock=${updates.stock}`);
        throw new ValidationError("El stock no puede ser negativo");
      }
      updates.stock = nextStock;

      if (nextStock === 0 && !updates.status) {
        updates.status = PRODUCT_STATUS.OUT_OF_STOCK;
      } else if (
        nextStock > 0 &&
        current.status === PRODUCT_STATUS.OUT_OF_STOCK &&
        !updates.status
      ) {
        updates.status = PRODUCT_STATUS.ACTIVE;
      }
    }

    if (updates.sku) {
      updates.sku = updates.sku.trim().toUpperCase();
      const duplicate = await productRepository.findBySku(updates.sku);
      if (duplicate && String(duplicate._id) !== String(id)) {
        logger.warning(`SKU duplicado al actualizar producto id=${id}: sku=${updates.sku}`);
        throw new ConflictError(
          `Ya existe otro producto con SKU ${updates.sku}`
        );
      }
    }

    const updated = await productRepository.updateById(id, updates);
    if (!updated) {
      logger.warning(`No se pudo actualizar el producto con id=${id}`);
      throw new NotFoundError(
        ERROR_CODES.PRODUCT_NOT_FOUND,
        "No se pudo actualizar el producto"
      );
    }
    logger.info(`Producto actualizado: id=${id}`);
    return updated;
  }

  async deleteProduct(id) {
    const deleted = await productRepository.softDeleteById(id);
    if (!deleted) {
      logger.warning(`Intento de eliminar producto inexistente id=${id}`);
      throw new NotFoundError(
        ERROR_CODES.PRODUCT_NOT_FOUND,
        "Producto no encontrado"
      );
    }
    logger.info(`Producto dado de baja (soft delete): id=${id}`);
    return deleted;
  }
}

export default new ProductService();