
import "server-only";

import { prisma } from "@/lib/prisma";

export class ReservationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ReservationError";
  }
}

type ReservationInput = {
  userId: string;
  productId: string;
  quantity: number;
};

export async function createReservation({
  userId,
  productId,
  quantity,
}: ReservationInput) {
  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 10
  ) {
    throw new ReservationError(
      "Reservation quantity must be between 1 and 10."
    );
  }

  return prisma.$transaction(async (tx) => {
    const updated = await tx.product.updateMany({
      where: {
        id: productId,
        status: "PUBLISHED",
        stock: {
          gte: quantity,
        },
        vendor: {
          status: "APPROVED",
        },
      },
      data: {
        stock: {
          decrement: quantity,
        },
      },
    });

    if (updated.count !== 1) {
      throw new ReservationError(
        "Insufficient stock or product unavailable."
      );
    }

    const product = await tx.product.findUnique({
      where: {
        id: productId,
      },
      select: {
        id: true,
        title: true,
        priceCents: true,
        stock: true,
      },
    });

    if (!product) {
      throw new ReservationError(
        "Product could not be found."
      );
    }

    const totalCents =
      product.priceCents * quantity;

    if (
      !Number.isSafeInteger(totalCents) ||
      totalCents <= 0 ||
      totalCents > 2147483647
    ) {
      throw new ReservationError(
        "Invalid reservation total."
      );
    }

    const order = await tx.order.create({
      data: {
        userId,
        status: "RESERVED",
        totalCents,
        items: {
          create: {
            productId: product.id,
            quantity,
            unitPriceCents: product.priceCents,
          },
        },
      },
      select: {
        id: true,
        status: true,
        totalCents: true,
      },
    });

    return {
      orderId: order.id,
      status: order.status,
      totalCents: order.totalCents,
      remainingStock: product.stock,
    };
  });
}
