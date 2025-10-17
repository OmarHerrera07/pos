import { create } from "zustand";
import { CouponResponseSchema, Product, ShoppingCart, Coupon } from './schemas';
import { devtools } from "zustand/middleware";

interface Store {
    total: number
    contents: ShoppingCart
    coupon: Coupon
    discount: number
    addToCart: (product: Product) => void
    updateQuantity: (id: Product['id'], quantity: number) => void
    removeFromCart: (id: Product['id']) => void
    calculateTotal: () => void
    applyCoupon: (couponName: string) => Promise<void>
    applyDiscount: (percentage: number) => void
    clearOrder: () => void

}
const initialState = {
    total: 0,
    contents: [],
    discount: 0,
    coupon: {
        percentage: 0,
        name: '',
        message: ''
    }
}
export const useStore = create<Store>()(devtools((set, get) => ({
    ...initialState,
    addToCart: (product) => {
        const { id: productId, categoryId, ...data } = product
        let contents: ShoppingCart = []
        const duplicate = get().contents.find(item => item.productId === productId);
        if (duplicate) {

            if (duplicate.quantity >= product.inventory) return;

            contents = get().contents.map(item => {
                if (item.productId === productId) {
                    return {
                        ...item,
                        quantity: item.quantity + 1
                    }
                }
                return item;
            })
        } else {

            contents = [...get().contents, {
                ...product,
                quantity: 1,
                productId
            }]
        }
        set(() => ({
            contents,
        }))

        get().calculateTotal();
    },
    updateQuantity: (id, quantity) => {
        const contents = get().contents.map(item => item.productId === id ? { ...item, quantity } : item);

        set(() => ({
            contents
        }))
        get().calculateTotal();

    },
    removeFromCart: (id) => {
        set((state) => (
            {
                contents: state.contents.filter(item => item.id !== id)
            }))
        if (get().contents.length === 0) {
            get().clearOrder();
        }
        get().calculateTotal();


    },
    calculateTotal: () => {
        const total = get().contents.reduce((total, item) => total + (item.quantity * item.price), 0);
        set(() => ({
            total
        }))

        if (get().coupon.percentage) {
            get().applyDiscount(get().coupon.percentage);
        }
    },
    applyCoupon: async (couponName) => {
        const req = await fetch('/coupons/api', {
            method: 'POST',
            body: JSON.stringify({
                coupon_name: couponName
            })
        })

        const json = await req.json();
        const coupon = CouponResponseSchema.parse(json);
        set(() => ({
            coupon
        }))

        if (coupon.percentage) {
            get().applyDiscount(coupon.percentage);
        }
    },
    applyDiscount: (percentage) => {
        const total = get().total - (get().total * (percentage / 100));
        const discount = get().total - total;
        set(() => ({
            total,
            discount
        }))
    },
    clearOrder: () => set(() => ({ ...initialState}))
})));