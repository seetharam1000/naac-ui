import { Gender } from './models';

export function getDefaultAvatarPath(gender: Gender | null | undefined): string {
  switch (gender) {
    case 'Male':
      return '/avatars/male.svg';
    case 'Female':
      return '/avatars/female.svg';
    case 'Transgender':
      return '/avatars/transgender.svg';
    default:
      return '/avatars/neutral.svg';
  }
}
