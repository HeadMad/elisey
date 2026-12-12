/**
 * Данные календаря из src/lib/data/schedule.json: матчи и агрегаты сезона.
 */
import scheduleData from '$lib/data/schedule.json';

export const MATCH_SCHEDULE = scheduleData.matches;
export const SEASON_AGGREGATE = scheduleData.aggregate;
