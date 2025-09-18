import { fetchListingsWithFitlers } from "@/app/api/listings";
import { useInfiniteQuery } from "@tanstack/react-query";


export function useInfiniteScrollFetch({ scrollRef, filters }: { scrollRef: HTMLElement | null, filters?: any }) {

  const {
    fetchNextPage,
    fetchPreviousPage,
    refetch,
    data,
    hasNextPage,
    hasPreviousPage,
    isFetching,
    isFetchingNextPage,
    isFetchingPreviousPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ['infiniteListingsFetch'],
    initialPageParam: 0,
    queryFn: ({ pageParam }) => fetchListingsWithFitlers(pageParam, filters),
    getNextPageParam: (lastPage: any) => {
      return lastPage?.next
    },
    getPreviousPageParam: (firstPage: any) => {
      return firstPage?.prev
    }
  });

  const handleScroll = () => {
    if (!isFetchingPreviousPage && hasPreviousPage && scrollRef && scrollRef.offsetTop <= (scrollRef.offsetTop + scrollRef.scrollTop)) {
      fetchPreviousPage();
    }
    else if (!isFetchingNextPage && hasNextPage && scrollRef && scrollRef?.clientHeight + scrollRef?.scrollTop >= scrollRef?.scrollHeight) {
      fetchNextPage();
    }
  };

  return {
    handleScroll,
    fetchNextPage,
    fetchPreviousPage,
    refetch,
    data,
    hasNextPage,
    hasPreviousPage,
    isFetching,
    isFetchingNextPage,
    isFetchingPreviousPage,
    isLoading,
    isError,
    error,
  }
};