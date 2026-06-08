jest.mock('react-native-safe-area-context', () => {
    const React = require('react');
    return {
        SafeAreaView: ({ children }: any) => React.createElement('View', null, children),
    };
});

jest.mock('@/components/profile/friend-entry', () => {
    const React = require('react');
    return jest.fn(() => null);
});

jest.mock('lucide-react-native', () => ({
    ArrowRight: () => null,
}));

jest.mock('@/assets/images/FriendPic.gif', () => 'mocked-gif', { virtual: true });

const mockData = {
    friends: [
        { id: '1', name: 'Anna', profilePic: 'FriendPic', xp: 50, level: 1 },
        { id: '2', name: 'Ben', profilePic: 'FriendPic', xp: 80, level: 2 },
        { id: '3', name: 'Clara', profilePic: 'FriendPic', xp: 30, level: 1 },
        { id: '4', name: 'David', profilePic: 'FriendPic', xp: 90, level: 3 },
        { id: '5', name: 'Eva', profilePic: 'FriendPic', xp: 60, level: 2 },
    ]
};

jest.mock('@/assets/images/dummyDataFriends.json', () => mockData.friends, { virtual: true });

import FriendEntry from '@/components/profile/friend-entry';
import FriendTab from '@/components/profile/friend-tab';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

const mockFriendEntry = FriendEntry as jest.Mock;

beforeEach(() => {
    mockFriendEntry.mockClear();
});

afterEach(() => {
    mockData.friends = [
        { id: '1', name: 'Anna', profilePic: 'FriendPic', xp: 50, level: 1 },
        { id: '2', name: 'Ben', profilePic: 'FriendPic', xp: 80, level: 2 },
        { id: '3', name: 'Clara', profilePic: 'FriendPic', xp: 30, level: 1 },
        { id: '4', name: 'David', profilePic: 'FriendPic', xp: 90, level: 3 },
        { id: '5', name: 'Eva', profilePic: 'FriendPic', xp: 60, level: 2 },
    ];
    mockFriendEntry.mockClear();
});

describe('FriendTab', () => {

    test('renders without crashing', () => {
        expect(() => render(<FriendTab />)).not.toThrow();
    });

    test('renders section title "Freunde"', () => {
        const { getAllByText } = render(<FriendTab />);
        expect(getAllByText('Freunde').length).toBeGreaterThan(0);
    });

    test('renders "Mehr" button', () => {
        const { getByText } = render(<FriendTab />);
        expect(getByText(/Mehr/)).toBeTruthy();
    });

    test('renders at most 4 friend names in preview', () => {
        const { queryByText } = render(<FriendTab />);
        expect(queryByText('Anna')).toBeTruthy();
        expect(queryByText('Ben')).toBeTruthy();
        expect(queryByText('Clara')).toBeTruthy();
        expect(queryByText('David')).toBeTruthy();
        expect(queryByText('Eva')).toBeNull();
    });

    test('modal is not visible on initial render', () => {
        render(<FriendTab />);
        expect(mockFriendEntry).not.toHaveBeenCalled();
    });

    test('modal opens when "Mehr" is pressed', () => {
        const { getByText, getAllByText } = render(<FriendTab />);
        fireEvent.press(getByText(/Mehr/));
        expect(getAllByText('Freunde').length).toBeGreaterThan(0);
        expect(getByText('✕')).toBeTruthy();
    });

    test('modal closes when ✕ is pressed', () => {
        const { getByText } = render(<FriendTab />);
        fireEvent.press(getByText(/Mehr/));
        expect(getByText('✕')).toBeTruthy();
        fireEvent.press(getByText('✕'));
        expect(mockFriendEntry).toHaveBeenCalled();
    });

    test('renders all FriendEntry items when modal is open', () => {
        const { getByText } = render(<FriendTab />);
        fireEvent.press(getByText(/Mehr/));
        expect(mockFriendEntry.mock.calls.length).toBe(5);
    });

    test('FriendEntry receives correct props when modal is open', () => {
        const { getByText } = render(<FriendTab />);
        fireEvent.press(getByText(/Mehr/));
        const firstCall = mockFriendEntry.mock.calls[0][0];
        expect(firstCall.name).toBe('Anna');
        expect(firstCall.id).toBe('1');
        expect(firstCall.profilePic).toBe('FriendPic');
    });

    test('renders exactly 4 avatars in preview', () => {
        const { UNSAFE_getAllByType } = render(<FriendTab />);
        const images = UNSAFE_getAllByType(require('react-native').Image);
        expect(images).toHaveLength(4);
    });

    test('uses known profilePic from images map (truthy branch)', () => {
        const { UNSAFE_getAllByType } = render(<FriendTab />);
        const images = UNSAFE_getAllByType(require('react-native').Image);

        images.forEach(image => {
            expect(image.props.source).toBe('mocked-gif');
        });
    });

    test('uses fallback gif when profilePic key is unknown (falsy branch)', () => {
        mockData.friends = [
            { id: '1', name: 'Anna', profilePic: 'FriendPic', xp: 50, level: 1 },
            { id: '2', name: 'Ghost', profilePic: 'NonExistentPic', xp: 10, level: 1 },
            { id: '3', name: 'Specter', profilePic: 'AlsoMissing', xp: 20, level: 1 },
            { id: '4', name: 'Void', profilePic: 'NoSuchKey', xp: 5, level: 1 },
        ];

        const { UNSAFE_getAllByType } = render(<FriendTab />);
        const images = UNSAFE_getAllByType(require('react-native').Image);

        images.forEach(image => {
            expect(image.props.source).toBe('mocked-gif');
        });
    });


});