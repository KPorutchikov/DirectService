import { ApiError } from './errors';

export type Envelope<T = unknown> = {
	result: T | null;
	error: ApiError | null;
	timeGenerated: Date;
	isError: boolean;
};
