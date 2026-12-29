import { Button, FormControl, InputLabel, MenuItem, Select, Tooltip } from "@mui/material";
import { useEffect, useState } from "react";
import { FiArrowDown, FiArrowUp, FiRefreshCw, FiSearch } from "react-icons/fi";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const Filter = ({ categories }) => {
    const [searchParams] = useSearchParams();
    const params = new URLSearchParams(searchParams);
    const pathname = useLocation().pathname;
    const navigate = useNavigate();

    const [category, setCategory] = useState("all");
    const [sortOrder, setSortOrder] = useState("asc");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        setCategory(searchParams.get("category") || "all");
        setSortOrder(searchParams.get("sortby") || "asc");
        setSearchTerm(searchParams.get("keyword") || "");
    }, [searchParams]);

    useEffect(() => {
        const handler = setTimeout(() => {
            const nextParams = new URLSearchParams(searchParams);
            if (searchTerm) {
                nextParams.set("keyword", searchTerm);
            } else {
                nextParams.delete("keyword");
            }
            navigate(`${pathname}?${nextParams.toString()}`);
        }, 700);

        return () => clearTimeout(handler);
    }, [searchTerm, searchParams, navigate, pathname]);

    const handleCategoryChange = (event) => {
        const selectedCategory = event.target.value;
        if (selectedCategory === "all") {
            params.delete("category");
        } else {
            params.set("category", selectedCategory);
        }
        navigate(`${pathname}?${params}`);
        setCategory(selectedCategory);
    };

    const toggleSortOrder = () => {
        setSortOrder((prevOrder) => {
            const newOrder = prevOrder === "asc" ? "desc" : "asc";
            params.set("sortby", newOrder);
            navigate(`${pathname}?${params}`);
            return newOrder;
        });
    };

    const handleClearFilters = () => {
        setSearchTerm("");
        navigate({ pathname });
    };

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-card flex lg:flex-row flex-col lg:justify-between items-stretch lg:items-center gap-4">
            {/* Search Bar */}
            <div className="relative flex items-center lg:w-[380px] w-full">
                <FiSearch className="absolute left-3.5 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border border-slate-300 text-slate-800 text-sm rounded-xl py-2.5 pl-10 pr-4 w-full bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition-all"
                />
            </div>

            {/* Category, Sort & Clear */}
            <div className="flex sm:flex-row flex-col gap-3 items-stretch sm:items-center">
                <FormControl variant="outlined" size="small" className="min-w-[150px]">
                    <InputLabel id="category-select-label">Category</InputLabel>
                    <Select
                        labelId="category-select-label"
                        value={category}
                        onChange={handleCategoryChange}
                        label="Category"
                        sx={{ borderRadius: "12px", backgroundColor: "#f8fafc" }}
                    >
                        <MenuItem value="all">All Categories</MenuItem>
                        {categories.map((item) => (
                            <MenuItem key={item.categoryId} value={item.categoryName}>
                                {item.categoryName}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Tooltip title={`Sorted by price: ${sortOrder}`}>
                    <Button
                        variant="contained"
                        onClick={toggleSortOrder}
                        className="flex items-center gap-2 h-10"
                        sx={{
                            borderRadius: "12px",
                            textTransform: "none",
                            fontWeight: 600,
                            backgroundColor: "#0f172a",
                            "&:hover": { backgroundColor: "#2563eb" },
                        }}
                    >
                        Price
                        {sortOrder === "asc" ? <FiArrowUp size={16} /> : <FiArrowDown size={16} />}
                    </Button>
                </Tooltip>

                <button
                    onClick={handleClearFilters}
                    className="inline-flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-4 h-10 rounded-xl text-sm font-semibold transition-colors"
                >
                    <FiRefreshCw size={15} />
                    <span>Clear</span>
                </button>
            </div>
        </div>
    );
};

export default Filter;