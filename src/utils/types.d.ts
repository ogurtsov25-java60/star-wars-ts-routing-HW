export interface SWContextValue {
    page: string;
    changePage: (page: string) => void;
}
export interface Character {
    name: string;
    img: string;
    url: string;
}