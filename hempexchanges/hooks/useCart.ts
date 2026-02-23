'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type CartItem = {
  productId: string
  storeId: string
  storeSlug: string
  storeName: string
  name: string
  price: number
  image: string
  quantity: number
  slug: string
}

type GroupedStoreItems = {
  storeName: string
  items: CartItem[]
  storeSubtotal: number
}

export type GroupedByStore = Record<string, GroupedStoreItems>

type CartStore = {
  items: CartItem[]
  hasMultipleStores: boolean
  addItem: (item: CartItem) => void
  removeItem: (productId: string, storeId: string) => void
  updateQuantity: (productId: string, storeId: string, quantity: number) => void
  clearCart: () => void
  itemCount: () => number
  subtotal: () => number
  groupedByStore: () => GroupedByStore
}

type PersistedCartState = Pick<CartStore, 'items'>

const CART_STORAGE_KEY = 'hempexchanges-cart'

const getHasMultipleStores = (items: CartItem[]): boolean => {
  return new Set(items.map((item) => item.storeSlug)).size > 1
}

const getGroupedByStore = (items: CartItem[]): GroupedByStore => {
  return items.reduce<GroupedByStore>((groups, item) => {
    if (!groups[item.storeSlug]) {
      groups[item.storeSlug] = {
        storeName: item.storeName,
        items: [],
        storeSubtotal: 0,
      }
    }

    groups[item.storeSlug].items.push(item)
    groups[item.storeSlug].storeSubtotal += item.price * item.quantity

    return groups
  }, {})
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      hasMultipleStores: false,
      addItem: (item) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (cartItem) =>
              cartItem.productId === item.productId && cartItem.storeId === item.storeId,
          )

          const nextItems =
            existingIndex === -1
              ? [...state.items, { ...item, quantity: Math.max(1, item.quantity) }]
              : state.items.map((cartItem, index) =>
                  index === existingIndex
                    ? {
                        ...cartItem,
                        quantity: cartItem.quantity + Math.max(1, item.quantity),
                      }
                    : cartItem,
                )

          return {
            items: nextItems,
            hasMultipleStores: getHasMultipleStores(nextItems),
          }
        })
      },
      removeItem: (productId, storeId) => {
        set((state) => {
          const nextItems = state.items.filter(
            (item) => !(item.productId === productId && item.storeId === storeId),
          )

          return {
            items: nextItems,
            hasMultipleStores: getHasMultipleStores(nextItems),
          }
        })
      },
      updateQuantity: (productId, storeId, quantity) => {
        set((state) => {
          const nextItems =
            quantity <= 0
              ? state.items.filter(
                  (item) => !(item.productId === productId && item.storeId === storeId),
                )
              : state.items.map((item) =>
                  item.productId === productId && item.storeId === storeId
                    ? { ...item, quantity }
                    : item,
                )

          return {
            items: nextItems,
            hasMultipleStores: getHasMultipleStores(nextItems),
          }
        })
      },
      clearCart: () => {
        set({
          items: [],
          hasMultipleStores: false,
        })
      },
      itemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      subtotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },
      groupedByStore: () => {
        return getGroupedByStore(get().items)
      },
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state): PersistedCartState => ({
        items: state.items,
      }),
      merge: (persistedState, currentState) => {
        const items = (persistedState as PersistedCartState | undefined)?.items ?? []

        return {
          ...currentState,
          items,
          hasMultipleStores: getHasMultipleStores(items),
        }
      },
    },
  ),
)
