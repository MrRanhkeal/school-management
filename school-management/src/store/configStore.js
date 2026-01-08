import { create } from "zustand";

// export const configStore = create((set) =>({
//     config: {
//         roll: null,
//         teacher: null,
//         subject: null,
//         class: null,
//     },
//     setConfig: (data)=> set((state) =>({
//         config: data,
//     })),
//     descrease: () => set((state) =>({
//         count: state.count - 1
//     }))
// }))

export const configStore = create((set) => ({
    config: {
        category: null,
        role: null,
        supplier: null,
        product_name: null,
        purchase_status: null,
        brand: null,
        customer: null,
    },
    setConfig: (params) =>
        set((state) => ({
            config: params,
        })),
    descrease: () =>
        set((state) => ({
            count: state.count - 1,
        })),
}));
