import { treasureHunts } from '#lib/treasure-hunt-catalog.js';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ cookies }) => {
	const huntId = cookies.get('active-treasure-hunt');
	const activeHunt = treasureHunts.find((hunt) => hunt.id === huntId);
	const initialProgressHuntIds = (cookies.get('treasure-hunt-progress-hunts') ?? '')
		.split(',')
		.filter((id) => treasureHunts.some((hunt) => hunt.id === id));

	return { initialActiveHuntId: activeHunt?.id ?? null, initialProgressHuntIds };
};
