import { useEffect, useState } from "react";



export function useGetScrollPages(container: HTMLElement | string, target: HTMLElement | string, ...dependencies: any[]) {
    const [page, setPage] = useState(0);
    const [pages, setPages] = useState<number[]>([]);

    const selectPage = (index: number) => {
        if (index >= pages.length || index < 0) return;
        setPage(page)
    };
    const nextPage = () => {
        selectPage(page + 1);
    };
    const prevPage = () => {
        selectPage(page - 1);
    }

    useEffect(() => {
        setPage(0);
        setPages([]);

        const containerElement = getElement(container);
        const targetElement = getElement(target);

        if (!containerElement || !targetElement) return;

        const arrayLength = Math.ceil(targetElement.offsetWidth / containerElement.offsetWidth);
        
        if (arrayLength <= 1) return;

        const widths = Array.from({ length: arrayLength }, () => containerElement.offsetWidth);
        widths[0] = 0;
        widths[widths.length - 1] = targetElement.offsetWidth % containerElement.offsetWidth;

        setPages(widths.reduce((arr, a, i) => [...arr, -a + arr[i]], [0]).slice(1, ));
    }, [...dependencies]);

    return {
        page,
        pages,
        selectPage,
        nextPage,
        prevPage
    };
};

function getElement(el: HTMLElement | string): HTMLDivElement | null {
    if (typeof el === 'string') return document.querySelector(el);
    else return (el as HTMLDivElement);
};