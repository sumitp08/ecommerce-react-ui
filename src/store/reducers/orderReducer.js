const initialState = {
    adminOrder: null,
    pagination: {},
    userOrders: null,
    userOrdersPagination: {},
};

export const orderReducer = (state = initialState, action) => {
    switch (action.type) {
        case "GET_ADMIN_ORDERS":
            return {
                ...state,
                adminOrder: action.payload,
                pagination: {
                    ...state.pagination,
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };
        case "GET_USER_ORDERS":
            return {
                ...state,
                userOrders: action.payload,
                userOrdersPagination: {
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };
        case "LOG_OUT":
            // don't leak one account's orders into the next login
            return initialState;
        default:
            return state;
    }
};