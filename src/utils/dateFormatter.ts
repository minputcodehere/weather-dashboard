import dayjs from 'dayjs';
import 'dayjs/locale/zh-tw';

// 設置中文繁體語言包
dayjs.locale('zh-tw');

/**
 * 格式化時間範圍顯示
 * @param startTime 開始時間
 * @param endTime 結束時間
 * @returns 格式化的時間範圍字串，例如：'8月1日 12:00 - 18:00'
 */
export const formatTimeRange = (startTime: string, endTime: string): string => {
  if (!startTime || !endTime) return '--';
  
  const start = dayjs(startTime);
  const end = dayjs(endTime);
  
  // 如果是同一天，只顯示月日一次
  if (start.isSame(end, 'day')) {
    return `${start.format('M月D日 HH:mm')} - ${end.format('HH:mm')}`;
  }
  
  // 跨日顯示完整日期
  return `${start.format('M月D日 HH:mm')} - ${end.format('M月D日 HH:mm')}`;
};


/**
 * 格式化更新時間
 * @param dateTime 時間字串
 * @returns 格式化的更新時間，例如：'2024年8月1日 下午12:00:00'
 */
export const formatUpdateTime = (dateTime?: string): string => {
  const time = dateTime ? dayjs(dateTime) : dayjs();
  return time.format('YYYY年M月D日 Ahh:mm:ss');
};