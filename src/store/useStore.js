import { create } from "zustand";
import { persist } from "zustand/middleware";
import { actions } from "../constants/common";

export const useRatingStore = create(
  persist(
    (set) => ({
      players: [
        { name: "Шамиль", rating: 6 },
        { name: "Байнур", rating: 6 },
        { name: "Тимур", rating: 6 },
        { name: "Дастан", rating: 6 },
        { name: "Атай", rating: 6 },
        { name: "Чопа", rating: 6 },
      ],

      addAction: (name, actionName) =>
        set((state) => ({
          players: state.players.map((p) =>
            p.name === name
              ? {
                  ...p,
                  rating: Math.min(
                    10, // максимум
                    +(p.rating + actions[actionName]).toFixed(2)
                  ),
                }
              : p
          ),
        })),

      resetRatings: () =>
        set((state) => {
          // Получаем текущие рейтинги
          const currentRatings = state.players;

          // Получаем историю из localStorage
          const history = JSON.parse(localStorage.getItem("history")) || [];

          // Добавляем текущий матч в историю
          history.push({
            date: new Date().toISOString(),
            players: currentRatings,
          });

          // Сохраняем обратно
          localStorage.setItem("history", JSON.stringify(history));

          // Сбрасываем рейтинг игроков
          return {
            players: [
              { name: "Шамиль", rating: 6 },
              { name: "Байнур", rating: 6 },
              { name: "Тимур", rating: 6 },
              { name: "Дастан", rating: 6 },
              { name: "Атай", rating: 6 },
              { name: "Чопа", rating: 6 },
            ],
          };
        }),
    }),

    {
      name: "rating-storage", // localStorage key
    }
  )
);
