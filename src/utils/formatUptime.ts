export function formatUptime(uptime: number): string {
	const secondsInMinute = 60;
	const secondsInHour = 60 * secondsInMinute;
	const secondsInDay = 24 * secondsInHour;
	const secondsInYear = 365 * secondsInDay;

	const years = Math.floor(uptime / secondsInYear);
	const days = Math.floor((uptime % secondsInYear) / secondsInDay);
	const hours = Math.floor((uptime % secondsInDay) / secondsInHour);
	const minutes = Math.floor((uptime % secondsInHour) / secondsInMinute);
	const seconds = Math.floor(uptime % secondsInMinute);

	let parts: string[] = [];

	if (years > 0) {
		parts.push(`${years}a`);
	};

	if (days > 0) {
		parts.push(`${days}j`);
	};

	if (hours > 0) {
		parts.push(`${hours}h`);
	};

	if (minutes > 0) {
		parts.push(`${minutes}min`);
	};

	parts.push(`${seconds}s`);

	return parts.join(" ");
};