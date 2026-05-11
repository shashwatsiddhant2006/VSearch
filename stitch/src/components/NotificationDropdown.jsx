import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: 'project',
    message: 'Dr. Sharma accepted your request to join the Deep Learning research project.',
    time: '2 hours ago',
    isRead: false,
    icon: 'group_add'
  },
  {
    id: 2,
    type: 'follow',
    message: 'Rahul started following your profile.',
    time: '5 hours ago',
    isRead: false,
    icon: 'person_add'
  },
  {
    id: 3,
    type: 'job',
    message: 'New opening for Frontend Developer in the Karuna team.',
    time: '1 day ago',
    isRead: true,
    icon: 'work'
  },
  {
    id: 4,
    type: 'system',
    message: 'Your project "VSearch" reached 100 stars!',
    time: '2 days ago',
    isRead: true,
    icon: 'star'
  }
];

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const toggleReadStatus = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`relative hover:text-white transition-colors flex items-center justify-center ${isOpen ? 'text-white' : 'text-gray-400'}`}
      >
        <span className="material-symbols-outlined">notifications</span>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary rounded-full border border-background"></span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-4 w-80 md:w-96 bg-surface border border-border/30 rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border/30 bg-surface">
            <h3 className="font-display font-bold text-white text-lg">Notifications</h3>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-xs font-semibold text-primary hover:text-accent transition-colors"
              >
                Mark all as read
              </button>
            )}
          </div>

          {/* Notification List */}
          <div className="flex flex-col max-h-[350px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                No notifications yet.
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id}
                  onClick={() => toggleReadStatus(notif.id)}
                  className={`flex items-start gap-3 p-4 border-b border-border/10 cursor-pointer transition-colors ${
                    !notif.isRead 
                      ? 'bg-primary/10 hover:bg-primary/20' 
                      : 'bg-surface hover:bg-white/5'
                  }`}
                >
                  {/* Unread Indicator & Icon */}
                  <div className="relative flex-shrink-0 mt-1 flex items-center justify-center">
                    {!notif.isRead && (
                      <span className="absolute -left-3 top-2.5 w-1.5 h-1.5 bg-primary rounded-full"></span>
                    )}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${!notif.isRead ? 'bg-primary/20 text-accent' : 'bg-surface-tint/5 text-gray-400'}`}>
                      <span className="material-symbols-outlined text-[16px]">{notif.icon}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 ml-1">
                    <p className={`text-sm leading-snug ${!notif.isRead ? 'text-white' : 'text-gray-400'}`}>
                      {notif.message}
                    </p>
                    <span className="text-xs text-gray-500 font-medium mt-0.5">
                      {notif.time}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-border/30 bg-surface text-center sticky bottom-0">
            <Link 
              to="#" 
              onClick={() => setIsOpen(false)}
              className="text-sm font-bold text-primary hover:text-accent transition-colors block w-full py-2"
            >
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
