export type LocationDto = {
	id: string;
	locationName: string;
	address: string;
	timeZone: string;
	createdAt: Date;
	updatedAt: Date;
	departmentCount: number;
};

export type Location = {
	id: string;
	name: string;
	address: string;
	timeZone: string;
};
