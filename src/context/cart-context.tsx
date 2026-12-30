import { createContext, ReactNode, useContext, useMemo, useState } from "react";

export type PaymentMethod = "Cash" | "Mobile Money";

export type PaymentStatus =
  | "Pending payment"
  | "Payment sent"
  | "Pay on pickup"
  | "Paid";

export type BreakfastCartItem = {
  cartId: string;
  productId: string;
  name: string;
  quantity: number;
  summary: string;
  unitPrice?: number;
  notes?: string;
};

export type SaladCartItem = {
  cartId: string;
  budget: number;
  quantity: number;
  includedIngredients: string[];
  excludedIngredients: string[];
  notes?: string;
};

export type CustomerProfile = {
  name: string;
  phone: string;
  floorOffice: string;
};

export type OrderRecord = {
  id: string;
  createdAt: string;
  status: "Received" | "Preparing" | "Ready for pickup" | "Completed";
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  customer: CustomerProfile;
  breakfastItems: BreakfastCartItem[];
  saladItems: SaladCartItem[];
  breakfastKnownTotal: number;
  saladTotal: number;
  hasUnpricedBreakfast: boolean;
  pickupNote?: string;
};

type CartContextValue = {
  breakfastItems: BreakfastCartItem[];
  saladItems: SaladCartItem[];
  orders: OrderRecord[];
  profile: CustomerProfile;
  isAuthenticated: boolean;
  totalCount: number;
  breakfastKnownTotal: number;
  saladTotal: number;
  hasUnpricedBreakfast: boolean;
  addBreakfastItem: (item: Omit<BreakfastCartItem, "cartId">) => void;
  updateBreakfastQty: (cartId: string, delta: number) => void;
  removeBreakfastItem: (cartId: string) => void;
  addSaladItem: (item: Omit<SaladCartItem, "cartId">) => void;
  updateSaladQty: (cartId: string, delta: number) => void;
  removeSaladItem: (cartId: string) => void;
  reorder: (order: OrderRecord) => void;
  markPaymentSent: (orderId: string) => void;
  updateProfile: (next: CustomerProfile) => void;
  signIn: (next: CustomerProfile) => void;
  signOut: () => void;
  placeOrder: (params: {
    customer: CustomerProfile;
    paymentMethod: PaymentMethod;
    pickupNote?: string;
  }) => OrderRecord;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [breakfastItems, setBreakfastItems] = useState<BreakfastCartItem[]>([]);
  const [saladItems, setSaladItems] = useState<SaladCartItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [profile, setProfile] = useState<CustomerProfile>({
    name: "",
    phone: "",
    floorOffice: "",
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signIn = (next: CustomerProfile) => {
    setProfile(next);
    setIsAuthenticated(true);
  };

  const signOut = () => {
    setIsAuthenticated(false);
  };

  const addBreakfastItem = (item: Omit<BreakfastCartItem, "cartId">) => {
    setBreakfastItems((prev) => [
      ...prev,
      { ...item, cartId: makeId("bf") },
    ]);
  };

  const updateBreakfastQty = (cartId: string, delta: number) => {
    setBreakfastItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeBreakfastItem = (cartId: string) => {
    setBreakfastItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const addSaladItem = (item: Omit<SaladCartItem, "cartId">) => {
    setSaladItems((prev) => [...prev, { ...item, cartId: makeId("sl") }]);
  };

  const updateSaladQty = (cartId: string, delta: number) => {
    setSaladItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeSaladItem = (cartId: string) => {
    setSaladItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const clearCart = () => {
    setBreakfastItems([]);
    setSaladItems([]);
  };

  const breakfastKnownTotal = useMemo(
    () =>
      breakfastItems.reduce(
        (sum, item) => sum + (item.unitPrice ?? 0) * item.quantity,
        0
      ),
    [breakfastItems]
  );

  const hasUnpricedBreakfast = useMemo(
    () => breakfastItems.some((item) => item.unitPrice === undefined),
    [breakfastItems]
  );

  const saladTotal = useMemo(
    () => saladItems.reduce((sum, item) => sum + item.budget * item.quantity, 0),
    [saladItems]
  );

  const totalCount = useMemo(
    () =>
      breakfastItems.reduce((sum, item) => sum + item.quantity, 0) +
      saladItems.reduce((sum, item) => sum + item.quantity, 0),
    [breakfastItems, saladItems]
  );

  const reorder = (order: OrderRecord) => {
    setBreakfastItems((prev) => [
      ...prev,
      ...order.breakfastItems.map((item) => ({
        ...item,
        cartId: makeId("bf"),
      })),
    ]);
    setSaladItems((prev) => [
      ...prev,
      ...order.saladItems.map((item) => ({
        ...item,
        cartId: makeId("sl"),
      })),
    ]);
  };

  const placeOrder: CartContextValue["placeOrder"] = ({
    customer,
    paymentMethod,
    pickupNote,
  }) => {
    const newOrder: OrderRecord = {
      id: `CH-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "Received",
      paymentMethod,
      paymentStatus:
        paymentMethod === "Mobile Money" ? "Pending payment" : "Pay on pickup",
      customer,
      breakfastItems: [...breakfastItems],
      saladItems: [...saladItems],
      breakfastKnownTotal,
      saladTotal,
      hasUnpricedBreakfast,
      pickupNote,
    };
    setProfile(customer);
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const markPaymentSent = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, paymentStatus: "Payment sent" }
          : order
      )
    );
  };

  const value: CartContextValue = {
    breakfastItems,
    saladItems,
    orders,
    profile,
    isAuthenticated,
    totalCount,
    breakfastKnownTotal,
    saladTotal,
    hasUnpricedBreakfast,
    addBreakfastItem,
    updateBreakfastQty,
    removeBreakfastItem,
    addSaladItem,
    updateSaladQty,
    removeSaladItem,
    reorder,
    markPaymentSent,
    updateProfile: setProfile,
    signIn,
    signOut,
    placeOrder,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
