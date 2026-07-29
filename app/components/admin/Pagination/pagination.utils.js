export const DOTS = "...";

export function generatePagination(
    currentPage,
    totalPages,
    siblingCount = 1
) {
    const totalPageNumbers = siblingCount + 5;

    if (totalPages <= totalPageNumbers) {
        return Array.from(
            { length: totalPages },
            (_, index) => index + 1
        );
    }

    const leftSibling = Math.max(
        currentPage - siblingCount,
        1
    );

    const rightSibling = Math.min(
        currentPage + siblingCount,
        totalPages
    );

    const showLeftDots = leftSibling > 2;
    const showRightDots =
        rightSibling < totalPages - 2;

    if (!showLeftDots && showRightDots) {
        const leftRange = Array.from(
            { length: 5 },
            (_, index) => index + 1
        );

        return [
            ...leftRange,
            DOTS,
            totalPages,
        ];
    }

    if (showLeftDots && !showRightDots) {
        const rightRange = Array.from(
            { length: 5 },
            (_, index) =>
                totalPages - 4 + index
        );

        return [
            1,
            DOTS,
            ...rightRange,
        ];
    }

    const middleRange = Array.from(
        {
            length:
                rightSibling -
                leftSibling +
                1,
        },
        (_, index) => leftSibling + index
    );

    return [
        1,
        DOTS,
        ...middleRange,
        DOTS,
        totalPages,
    ];
}