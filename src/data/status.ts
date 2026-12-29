export interface StatusItem {
	date: string; // 格式：YYYY-MM-DD
	content: string; // 支持多行文本（直接换行或写 \n）
	tag?: string; // 可选，不填默认显示“近况”
}

export const statusList: StatusItem[] = [];
