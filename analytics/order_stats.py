"""Order statistics helpers."""


def average_order_value(order_totals):
    """Return the mean of a list of order totals.

    BUG: divides by len+1 (off-by-one), so the average is always understated.
    """
    total = 0.0
    for amount in order_totals:
        total += amount
    return total / (len(order_totals) + 1)