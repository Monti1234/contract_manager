import React from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { 
  XMarkIcon,
  HomeIcon,
  UsersIcon,
  DocumentTextIcon,
  ClockIcon,
  CurrencyDollarIcon,
  BanknotesIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { UserRole } from '@shared/types'
import { clsx } from 'clsx'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface NavigationItem {
  name: string
  href: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  roles?: UserRole[]
  permissions?: string[]
}

const navigation: NavigationItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Students', href: '/students', icon: AcademicCapIcon, roles: [UserRole.HR_MANAGER, UserRole.DEPARTMENT_MANAGER, UserRole.RAF, UserRole.SYSTEM_ADMIN] },
  { name: 'Contracts', href: '/contracts', icon: DocumentTextIcon },
  { name: 'Hours', href: '/hours', icon: ClockIcon },
  { name: 'Budgets', href: '/budgets', icon: ChartBarIcon, roles: [UserRole.RAF, UserRole.DEPARTMENT_MANAGER, UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN] },
  { name: 'Activity Plans', href: '/activity-plans', icon: ChartBarIcon, roles: [UserRole.RAF, UserRole.DEPARTMENT_MANAGER, UserRole.SYSTEM_ADMIN] },
  { name: 'Payments', href: '/payments', icon: CurrencyDollarIcon, roles: [UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN] },
  { name: 'Payment Batches', href: '/payments/batches', icon: BanknotesIcon, roles: [UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN] },
  { name: 'Users', href: '/users', icon: UsersIcon, roles: [UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN] },
  { name: 'Settings', href: '/settings', icon: Cog6ToothIcon, roles: [UserRole.SYSTEM_ADMIN] }
]

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuthStore()

  const filteredNavigation = navigation.filter(item => {
    if (!item.roles) return true
    return user?.role && item.roles.includes(user.role)
  })

  const SidebarContent = () => (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4 dark:bg-gray-900">
      <div className="flex h-16 shrink-0 items-center">
        <div className="flex items-center">
          <AcademicCapIcon className="h-8 w-8 text-primary-600" />
          <span className="ml-2 text-lg font-bold text-gray-900 dark:text-white">
            ContractManager
          </span>
        </div>
      </div>
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {filteredNavigation.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      clsx(
                        isActive
                          ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400'
                          : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-primary-400 dark:hover:bg-gray-800',
                        'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors'
                      )
                    }
                    onClick={() => onClose()}
                  >
                    <item.icon
                      className="h-6 w-6 shrink-0"
                      aria-hidden="true"
                    />
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </nav>

      {/* User info */}
      <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <UserCircleIcon className="h-8 w-8 text-gray-400" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {user ? formatFullName(user.firstName, user.lastName) : 'User'}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {user?.role.replace('_', ' ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile sidebar */}
      <Transition.Root show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={onClose}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-900/80" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                    <button
                      type="button"
                      className="-m-2.5 p-2.5"
                      onClick={onClose}
                    >
                      <span className="sr-only">Close sidebar</span>
                      <XMarkIcon className="h-6 w-6 text-white" aria-hidden="true" />
                    </button>
                  </div>
                </Transition.Child>
                <SidebarContent />
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4 dark:border-gray-700 dark:bg-gray-900">
          <SidebarContent />
        </div>
      </div>
    </>
  )
}