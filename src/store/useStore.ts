
import { create } from "zustand";
import { IMainStore } from "@/interface";

export const useStore = create<IMainStore>((set) => ({

isShowPopup: false,
errorMessage: '',

setShowPopup: (flag)=> set({ isShowPopup: flag }),
setErrorMessage: (mes)=> set({ errorMessage: mes }),

}));
