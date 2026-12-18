import {
  BellIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  DocumentPlusIcon,
  HomeIcon,
  LifebuoyIcon,
  MagnifyingGlassCircleIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline'
import { USER_PATHS } from './paths'

export const USER_NAV_GROUPS = [
  {
    id: 'main',
    label: 'প্রধান',
    items: [
      {
        to: USER_PATHS.dashboard,
        label: 'ড্যাশবোর্ড',
        icon: HomeIcon,
        end: true,
      },
      {
        to: USER_PATHS.applications,
        label: 'আমার আবেদন',
        icon: ClipboardDocumentListIcon,
      },
      {
        to: USER_PATHS.apply,
        label: 'নতুন আবেদন',
        icon: DocumentPlusIcon,
      },
      {
        to: USER_PATHS.tracking,
        label: 'ট্র্যাকিং',
        icon: MagnifyingGlassCircleIcon,
      },
    ],
  },
  {
    id: 'account',
    label: 'অ্যাকাউন্ট',
    items: [
      {
        to: USER_PATHS.profile,
        label: 'প্রোফাইল',
        icon: UserCircleIcon,
      },
      {
        to: USER_PATHS.notifications,
        label: 'নোটিফিকেশন',
        icon: BellIcon,
      },
      {
        to: USER_PATHS.settings,
        label: 'সেটিংস',
        icon: Cog6ToothIcon,
      },
      {
        to: USER_PATHS.support,
        label: 'সহায়তা',
        icon: LifebuoyIcon,
      },
    ],
  },
]

export const USER_NAV_FLAT = USER_NAV_GROUPS.flatMap((group) => group.items)
