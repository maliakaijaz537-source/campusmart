
import "server-only";

import { prisma } from "@/lib/prisma";

export async function getProductReviews(
  productId: string
) {
  return prisma.review.findMany({
    where: {
      productId,
    },
    select: {
      id: true,
      rating: true,
      comment: true,
      createdAt: true,
      user: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [
      { createdAt: "desc" },
      { id: "asc" },
    ],
    take: 10,
  });
}

export async function getProductReviewSummary(
  productId: string
) {
  const result = await prisma.review.aggregate({
    where: {
      productId,
    },
    _avg: {
      rating: true,
    },
    _count: {
      _all: true,
    },
  });

  return {
    averageRating: result._avg.rating ?? 0,
    totalReviews: result._count._all,
  };
}
