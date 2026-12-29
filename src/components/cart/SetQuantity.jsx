const SetQuantity = ({
    quantity,
    cardCounter,
    handeQtyIncrease,
    handleQtyDecrease,
}) => {
    return (
        <div className="flex gap-4 items-center">
            {!cardCounter && (
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Qty
                </div>
            )}
            <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                <button
                    disabled={quantity <= 1}
                    className="px-3 py-1.5 text-slate-700 font-semibold hover:bg-slate-200/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    onClick={handleQtyDecrease}
                >
                    −
                </button>
                <span className="px-3 py-1.5 text-sm font-bold text-slate-900 min-w-[2.25rem] text-center bg-white border-x border-slate-200">
                    {quantity}
                </span>
                <button
                    className="px-3 py-1.5 text-slate-700 font-semibold hover:bg-slate-200/70 transition-colors"
                    onClick={handeQtyIncrease}
                >
                    +
                </button>
            </div>
        </div>
    );
};

export default SetQuantity;