export type Period = {
    usage_id: number,
    startDate: string,
    endDate?: string,
    lens_id: number,
    lens_name: string,
    lens_day: number,
}

export type PeriodValues = {
    lensId: number,
    startDate: string,
    endDate?: string,
};
