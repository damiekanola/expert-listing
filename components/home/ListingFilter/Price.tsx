
import { PriceIcon } from "@/components/assets/home/filter";
import { Box, Button, Center, HStack, Input, PopoverCloseButton, RangeSlider, RangeSliderFilledTrack, RangeSliderThumb, RangeSliderTrack, Stack, Text, VStack } from "@chakra-ui/react";
import React, { useEffect, useMemo, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { FilterInput } from "./FilterInput";
import { formatPricesFilter, formatToCurrency, shortenPrice } from "@/utils/formatting/amount";
import { FaAngleDown } from "react-icons/fa";

const PRICE_TYPES = [
    {
        title: "List Price",
        value: "list-price"
    },
    // {
    //     title: "Monthly Payment",
    //     value: "monthly-payment"
    // }
];

const MIN_PRICE = 0;
const MAX_PRICE = 999_999_999;
const ABS_MAX_PRICE = 999_999_999_999;
const MIN_RANGE_VALUE = 0;
const MAX_RANGE_VALUE = 500_000_000;

type PriceFiltersFormProps = { 
    id?: string;
    price: { min: number; max: number; }; 
    selectPrice: (min: number, max: number) => void; 
    isSubmitting?: boolean;
    stopSubmitting?: () => void;
    startSubmitting?: () => void;
    isMobileFilter?: boolean;
    isResetting?: boolean;
    stopReset?: () => void;
    startReset?: () => void;
    isHeaderFilter?: boolean;
    isSearchFilter?: boolean;
    isSubmittingAllFilters?: boolean;
    submitAllFilters?: () => void;
    isHidingLabel?: boolean;
    placeholder?: string;
    isShowingOnlyMinPrice?: boolean;
    isShowingOnlyMaxPrice?: boolean;
};

export default function Price({ id, placeholder, price = { min: 0, max: 0 }, selectPrice, isHeaderFilter, isSearchFilter, isSubmittingAllFilters, submitAllFilters, isHidingLabel, isShowingOnlyMaxPrice, isShowingOnlyMinPrice }: PriceFiltersFormProps) {
    const [isResetting, setIsResetting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const startReset = () => {
        setIsResetting(true);
    };
    const stopReset = () => {
        setIsResetting(false);
    };

    const startSubmitting = () => {
        setIsSubmitting(true);
    };
    const stopSubmitting = () => {
        setIsSubmitting(false);
    }

    return (
        <FilterInput
            placement={isSearchFilter || isHeaderFilter || isShowingOnlyMaxPrice ? "bottom-end" : "bottom-start"}
            handleOpen={startReset}
            Trigger={
                <Box position="relative" height={isHeaderFilter || isSearchFilter ? "fit-content" : "100%"} flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height={isHeaderFilter || isSearchFilter ? "fit-content" : "100%"} direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        {!isHeaderFilter && !isSearchFilter ? <Text fontSize={{ xl: "13px", base: "12px" }} fontWeight="400" color="Grey.20" lineHeight="150%" opacity={isHidingLabel ? 0 : 1}>Price</Text> : null}
                        <Button 
                            variant="unstyled" 
                            display="flex" 
                            width="100%" 
                            alignItems="center" 
                            justifyContent="center" 

                            bg={isSearchFilter ? "background.2" : "transparent"}
                            height={isHeaderFilter ? "40px" : isSearchFilter ? "50px" : "24px"} 
                            rounded={isSearchFilter ? "8px" : "none"} 
                            border={isSearchFilter ? "1px solid" : "none"} 
                            borderColor={isSearchFilter ? "border_color.1" : "transparent"}

                            gap={isHeaderFilter ? "8px" : isSearchFilter ? "4px" : { xl: "8px", base: "4px" }}
                            px={isHeaderFilter ? "16px" : isSearchFilter ? "12px" : "0"}
                        >
                            <PriceIcon boxSize={{ xl: "24px", base: isHeaderFilter ? "20px" : "16px" }} color="text.2" />
                            <Box 
                                position="relative" 
                                flex="1"
                            >
                                <Box position="absolute" top="0" left="0" width="100%" height="100%" display="flex" alignItems="center" justifyContent="flex-start">
                                    <Text position="absolute" display="block" width="100%" isTruncated  color={isHeaderFilter && !price.min && !price.max ? "Grey.20" : "text.1"} fontWeight="400" fontSize={isSearchFilter || isHeaderFilter ? "16px" : { xl: "19px", base: "14px" }} textAlign="left">
                                        {!isShowingOnlyMaxPrice && !isShowingOnlyMinPrice && price.min && !price.max && price.max <= ABS_MAX_PRICE ? `Above ${shortenPrice(price.min)}` : ''}
                                        {!isShowingOnlyMaxPrice && !isShowingOnlyMinPrice && price.max && price.max <= ABS_MAX_PRICE && !price.min ? `Below ${shortenPrice(price.max)}` : ''}
                                        {!isShowingOnlyMaxPrice && !isShowingOnlyMinPrice && price.max && price.max <= ABS_MAX_PRICE && price.min ? `${shortenPrice(price.min)} - ${shortenPrice(price.max)}` : ''}
                                        {!isShowingOnlyMaxPrice && !isShowingOnlyMinPrice && !price.max && !price.min ? (placeholder ? placeholder : 'Price') : ''}
                                        {isShowingOnlyMaxPrice ? (price.max ? shortenPrice(price.max) : placeholder) : ""}
                                        {isShowingOnlyMinPrice ? (price.min ? shortenPrice(price.min) : placeholder) : ""}
                                    </Text>
                                </Box>
                            </Box>
                            {
                                isHeaderFilter ?
                                    <Center boxSize="20px" color="#98A2B3">
                                        <FaAngleDown size={12} />
                                    </Center> :
                                    <FiChevronDown size={18} width="18px" />
                            }
                        </Button>
                    </Stack>
                </Box>
            }
        >
            <PriceFiltersForm
                id={id}
                price={price}
                selectPrice={selectPrice}
                isResetting={isResetting}
                stopReset={stopReset}
                isSubmitting={isSubmitting}
                startSubmitting={startSubmitting}
                stopSubmitting={stopSubmitting}
                isSubmittingAllFilters={isSubmittingAllFilters}
                submitAllFilters={submitAllFilters}
                isShowingOnlyMaxPrice={isShowingOnlyMaxPrice}
                isShowingOnlyMinPrice={isShowingOnlyMinPrice}
            />
        </FilterInput>
    )
};

export function PriceFiltersForm({ id, price, selectPrice, isMobileFilter, isResetting, stopReset, isSubmitting, stopSubmitting, startSubmitting, isSubmittingAllFilters, submitAllFilters }: PriceFiltersFormProps) {
    const [paymentType, setPaymentType] = useState("list-price");

    const [initialValue, setInitialValue] = useState({ min: 0, max: 0 });
    const [finalValue, setFinalValue] = useState({ min: 0, max: 0 });

    const { minValue, maxValue } = useMemo(() => formatPricesFilter(initialValue), [initialValue]);

    const choosePrice = (value: number, key: string) => {
        if ((key === "min" && finalValue.max) || (key === "max" && finalValue.min)) {
            const newValue = key === "min" ?
                Math.abs(Math.max(Math.min(Number(value), finalValue.max), MIN_PRICE)) :
                Math.abs(Math.min(Math.max(Number(value), finalValue.min), MAX_PRICE));
            setFinalValue({ ...finalValue, [key]: newValue });
        } else {
            setFinalValue({ ...finalValue, [key]: Math.abs(Number(value)) });
        }
    }
    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        
        const numberValue = !isNaN(parseFloat(event.target.value.replace(/[^0-9.]/g, ''))) ? 
            parseFloat(event.target.value.replace(/[^0-9.]/g, '')) : 
            0;
        setInitialValue((prev) => ({ ...prev, [event.target.name]: Math.abs(numberValue) }));
    };
    const handleBlur: React.FocusEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        
        const numberValue = !isNaN(parseFloat(event.target.value.replace(/[^0-9.]/g, ''))) ? 
            parseFloat(event.target.value.replace(/[^0-9.]/g, '')) : 
            0;
        choosePrice(numberValue, event.target.name);
    };
    const handleRangeChange = ([minValue, maxValue]: number[]) => {
        setFinalValue({ min: minValue, max: maxValue });
    };
    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
        event?.preventDefault();
        if (startSubmitting) startSubmitting();
    };
    const revert = () => {
        setFinalValue(price);
        setInitialValue(price);
    };

    useEffect(() => {
        setInitialValue(finalValue);
    }, [finalValue]);

    useEffect(() => {
        if (isResetting && stopReset) {
            revert();
            stopReset();
        };
    }, [isResetting, price, revert, stopReset]);

    useEffect(() => {
        if (isSubmitting && stopSubmitting) {
            selectPrice(finalValue.min, finalValue.max);
            stopSubmitting();

            if (isSubmittingAllFilters && submitAllFilters) submitAllFilters();
        }
    }, [finalValue, isSubmitting, stopSubmitting, selectPrice, isSubmittingAllFilters, submitAllFilters]);
    
    return (
        <Box id={id ? `price_filter_${id}` : undefined} as="form" onSubmit={handleSubmit} width={isMobileFilter ? "100%" : "375px"}>
            <VStack 
                position="relative" 
                justifyContent="flex-start" 
                gap="0" 
                width="100%" 
                rounded={isMobileFilter ? "0" : "24px"}
                border={isMobileFilter ? "1px 0 1px 0 solid" : "1px solid"}
                borderColor="border_color.1"
                bg={isMobileFilter ? "tranparent" : "background.2"}
                boxShadow={isMobileFilter ? "none" : "0 4px 6px -2px rgba(0, 0, 0, 0.05)"}
            >
                <VStack alignItems="flex-start" gap="0px" width="100%" padding='0'>
                    <Text width="100%" py="16px" px={{ xl: "16px", base: "20px" }} fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">Price</Text>
                    <HStack px="16px" display="none" width="100%" justifyContent="flex-start" gap="24px" borderY={isMobileFilter ? "none" : "1px solid"} borderColor="border_color.1">
                        {
                            PRICE_TYPES.map(({ title, value }) => (
                                <Button 
                                    key={title}
                                    value={value}
                                    variant="unstyled"
                                    position="relative"
                                    height="44px"
                                    px="12px"
                                    rounded="0"
                                    borderBottom="1.5px solid"
                                    borderColor={value === paymentType ? "Green.2" : "transparent"}
                                    color={value === paymentType ? "Green.2" : "Grey.20"}
                                    onClick={() => setPaymentType(value)}
                                >
                                    <Text fontSize="16px" lineHeight="140%" fontWeight="500">{title}</Text>
                                </Button>
                            ))
                        }
                    </HStack>
                    <VStack alignItems="stretch" width="100%" gap="0" padding={isMobileFilter ? "24px 20px" : "20px 16px"}>
                        <HStack justifyContent="stretch" alignItems="center" gap="8px">
                            <Input 
                                variant="unstyled" 
                                type="text" 
                                name="min"
                                value={minValue}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Minimum price" 
                                px="12px"
                                height="50px"
                                border="1px solid"
                                borderColor="border_color.1"
                                rounded="8px"
                                bg="#FAFAFA"
                                fontSize="16px"
                                fontWeight="400"
                                lineHeight="140%"
                                color="Grey.19"
                                _focus={{ borderColor: "Green.2" }}
                                _placeholder={{ color: "Grey.19" }}
                            />
                            <Box width="12px" height="1px" border="0" outline="0" bg="border_color.1" />
                            <Input 
                                variant="unstyled" 
                                type="text" 
                                name="max"
                                value={maxValue}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Maximum price" 
                                px="12px"
                                height="50px"
                                border="1px solid"
                                borderColor="border_color.1"
                                rounded="8px"
                                bg="#FAFAFA"
                                fontSize="16px"
                                fontWeight="400"
                                lineHeight="140%"
                                color="Grey.19"
                                _focus={{ borderColor: "Green.2" }}
                                _placeholder={{ color: "Grey.19" }}
                            />
                        </HStack>
                        <Box px={3} width="100%">
                            <RangeSlider
                                mt="10px"
                                height="24px"
                                aria-label={['min', 'max']} 
                                onChange={handleRangeChange} 
                                min={MIN_RANGE_VALUE} 
                                max={MAX_RANGE_VALUE} 
                                defaultValue={[MIN_RANGE_VALUE, MAX_RANGE_VALUE]}
                                value={[Math.max(finalValue.min, MIN_RANGE_VALUE), (finalValue.max ? Math.min(finalValue.max, MAX_RANGE_VALUE) : MAX_RANGE_VALUE)]}
                            >
                                <RangeSliderTrack height="6px" bg="background.1">
                                    <RangeSliderFilledTrack bg="Green.2" />
                                </RangeSliderTrack>
                                <RangeSliderThumb index={0} boxSize={6} transform="none" border="1.5px solid" borderColor='Green.2' background="background.2" />
                                <RangeSliderThumb index={1} boxSize={6} border="1.5px solid" borderColor='Green.2' background="background.2" />
                            </RangeSlider>
                        </Box>
                        <HStack justifyContent="space-between" gap="24px">
                            <Text fontSize="16px" fontWeight="400" color="Grey.20">{formatToCurrency({ amount: MIN_RANGE_VALUE })}</Text>
                            <Text fontSize="16px" fontWeight="400" color="Grey.20" left="0">{formatToCurrency({ amount: MAX_RANGE_VALUE })}+</Text>
                        </HStack>
                    </VStack>
                </VStack>
                {
                    !isMobileFilter ?
                        <Box width="100%" padding="16px 12px">
                            <PopoverCloseButton 
                                variant="unstyled" 
                                type="submit" 
                                position="relative" 
                                left="0" 
                                top="0"
                                width="100%" 
                                height="46px" 
                                display="flex" 
                                alignItems="center" 
                                justifyContent="center" 
                                bg="Green.2" 
                                color="White" 
                                rounded="full"
                            >
                                <Text fontSize="16px" fontWeight="500">Apply Filter</Text>
                            </PopoverCloseButton>
                        </Box> :
                        null
                }
            </VStack>
        </Box>
    )
}