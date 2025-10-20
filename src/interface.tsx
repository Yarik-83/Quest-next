
export interface IQuest {
  description: string;
  genre: string[];
  people: string;
  id: number;
  picture: string;
  time: string;
  title: string;
  level: string;
}

export interface INavLik {
  lable: string;
  href: string;
}

export interface IMainStore {
  isShowPopup: boolean,
  errorMessage: string,

  setShowPopup: (flag:boolean)=> void,
  setErrorMessage: (mes: string) => void,
}