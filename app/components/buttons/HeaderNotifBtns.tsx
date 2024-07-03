import { messageNotificationIcon, notificationIcon, plusIcon } from '@/helpers/svgs'

export default function HeaderNotifBtns() {
    return (
        <div>
            <div className='hidden minDesktop:flex gap-6'>
                <button>
                    {messageNotificationIcon()}
                </button>
                <button>
                    {notificationIcon()}
                </button>
            </div>

            {/* Mobile */}
            <div className='flex items-center gap-4 minDesktop:hidden'>
            <button>
                {plusIcon()}
            </button>
            <button>
                {notificationIcon()}
            </button>
        </div>
        </div>
    )
}

export function HeaderNotifBtnsMobile() {
    return (
        <div className='flex items-center gap-4'>
            <button>
                {plusIcon()}
            </button>
            <button>
                {notificationIcon()}
            </button>
        </div>
    )
}

