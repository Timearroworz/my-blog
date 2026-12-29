export interface StatusItem {
	date: string; // 格式：YYYY-MM-DD
	content: string; // 支持多行文本（直接换行或写 \n）
	tag?: string; // 可选，不填默认显示“近况”
}

export const statusList: StatusItem[] = [
	{
		date: "2026-12-29",
		content: "把博客的归档和近况合并成了时间线，以后长文和随手记的动态都在这里按时间排。",
	},
];
