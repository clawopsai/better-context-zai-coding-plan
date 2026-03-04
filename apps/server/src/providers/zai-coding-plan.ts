import { createOpenAICompatible } from '@ai-sdk/openai-compatible';

const DEFAULT_BASE_URL = 'https://api.z.ai/api/coding/paas/v4';

const readEnv = (key: string) => {
	const value = process.env[key];
	return value && value.trim().length > 0 ? value.trim() : undefined;
};

export function createZaiCodingPlan(
	options: {
		apiKey?: string;
		baseURL?: string;
		headers?: Record<string, string>;
		name?: string;
	} = {}
) {
	const provider = createOpenAICompatible({
		name: options.name ?? 'zai-coding-plan',
		apiKey: options.apiKey ?? readEnv('ZAI_CODING_PLAN_API_KEY'),
		baseURL: options.baseURL ?? readEnv('ZAI_CODING_PLAN_BASE_URL') ?? DEFAULT_BASE_URL,
		headers: options.headers
	});

	return (modelId: string) => provider.chatModel(modelId);
}
