import { ResolvedValues } from "framer-motion";
import { useEffect, useState } from "react";



export function useGetScrollPages(container: HTMLElement | string, target: HTMLElement | string, ...dependencies: any[]) {
    const [page, setPage] = useState(0);
    const [pages, setPages] = useState<number[]>([]);
    const [translateX, setTranslateX] = useState(0);

    const selectPage = (index: number, isMovingPage?: boolean) => {
        if (index >= pages.length || index < 0) return;
        setPage(index);

        if (isMovingPage) moveCarousel(index);
    };
    const nextPage = () => {
        selectPage(page + 1, true);
    };
    const prevPage = () => {
        selectPage(page - 1, true);
    };
    const moveCarousel = (index: number) => {
        if (index >= pages.length || index < 0) return;
        setTranslateX(pages[index]);
    };
        
    const handleDragUpdate = (latest: ResolvedValues) => {
        const absPages = pages.map((page) => Math.abs(page))
        const xValue = Math.max(0, Math.min(absPages[pages.length -1 ], Math.abs(Number(latest.x))));
        const currentPageIndex = absPages.findIndex((page) => xValue <= page);
        selectPage(currentPageIndex >= 0 ? currentPageIndex : 0);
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
        prevPage,
        translateX,
        moveCarousel,
        handleDragUpdate
    };
};

function getElement(el: HTMLElement | string): HTMLDivElement | null {
    if (typeof el === 'string') return document.querySelector(el);
    else return (el as HTMLDivElement);
};