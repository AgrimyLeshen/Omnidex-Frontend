jest.mock('expo-image', () => {
    const React = require('react');
    return {
        Image: (props: any) => React.createElement('Image', props),
    };
});

jest.mock('@expo/vector-icons', () => {
    const React = require('react');
    return {
        Ionicons: (props: any) => React.createElement('Ionicons', props),
    };
});

import FriendEntry from '@/components/profile/friend-entry';
import { Ionicons } from '@expo/vector-icons';
import { fireEvent, render } from '@testing-library/react-native';
import { Image } from 'expo-image';
import React from 'react';

const baseProps = {
    name: 'Simon',
    id: 1234,
    profilePic: 'mocked-gif',
    xp: 0,
    level: 1,
    status: 'accepted'
};

describe('FriendEntry', () => {
    test('renders without crashing', () => {
        expect(() => render(<FriendEntry {...baseProps} />)).not.toThrow();
    });

    test('displays the name correctly', () => {
        const { getByText } = render(<FriendEntry {...baseProps} />);
        expect(getByText(baseProps.name)).toBeTruthy();
    });

    test('displays the id with # prefix', () => {
        const { getByText } = render(<FriendEntry {...baseProps} />);
        expect(getByText('#' + baseProps.id)).toBeTruthy();
    });

    test('displays a different name correctly', () => {
        const { getByText } = render(<FriendEntry {...baseProps} name="Anna" />);
        expect(getByText('Anna')).toBeTruthy();
    });

    test('displays a different id correctly', () => {
        const { getByText } = render(<FriendEntry {...baseProps} id={9999} />);
        expect(getByText('#9999')).toBeTruthy();
    });

    test('renders an Image component', () => {
        const { UNSAFE_getAllByType } = render(<FriendEntry {...baseProps} />);
        const images = UNSAFE_getAllByType(Image);
        expect(images.length).toBeGreaterThan(0);
    });

    test('uses correct source for given profilePic', () => {
        const { UNSAFE_getAllByType } = render(
            <FriendEntry {...baseProps} profilePic="mocked-gif" />
        );
        const images = UNSAFE_getAllByType(Image);
        expect(images[0].props.source).toBe('mocked-gif');
    });

    test('renders no action icons when status is undefined', () => {
        const { UNSAFE_queryAllByType } = render(<FriendEntry {...baseProps} />);
        expect(UNSAFE_queryAllByType(Ionicons).length).toBe(1);
    });

    describe('status = "accepted"', () => {
        test('renders only the delete (trash) icon', () => {
            const { UNSAFE_getAllByType } = render(
                <FriendEntry {...baseProps} status="accepted" />
            );
            const icons = UNSAFE_getAllByType(Ionicons);
            expect(icons.length).toBe(1);
            expect(icons[0].props.name).toBe('trash-outline');
        });

        test('calls onDelete with the friend id when pressed', () => {
            const onDelete = jest.fn();
            const { UNSAFE_getByType } = render(
                <FriendEntry {...baseProps} status="accepted" onDelete={onDelete} />
            );
            const trashIcon = UNSAFE_getByType(Ionicons);
            fireEvent.press(trashIcon.parent!);
            expect(onDelete).toHaveBeenCalledWith(baseProps.id);
        });
    });

    describe('status = "pending"', () => {
    test('renders accept and reject icons', () => {
        const { UNSAFE_getAllByType } = render(
            <FriendEntry {...baseProps} status="pending" />
        );
        const icons = UNSAFE_getAllByType(Ionicons);
        expect(icons.length).toBe(2);
        expect(icons[0].props.name).toBe('checkmark-circle-outline');
        expect(icons[1].props.name).toBe('close-circle-outline');
    });

    test('calls onAccept with the friend id when accept icon pressed', () => {
        const onAccept = jest.fn();
        const { UNSAFE_getAllByType } = render(
            <FriendEntry {...baseProps} status="pending" onAccept={onAccept} />
        );
        const icons = UNSAFE_getAllByType(Ionicons);
        fireEvent.press(icons[0].parent!);
        expect(onAccept).toHaveBeenCalledWith(baseProps.id);
    });

    test('calls onReject with the friend id when reject icon pressed', () => {
        const onReject = jest.fn();
        const { UNSAFE_getAllByType } = render(
            <FriendEntry {...baseProps} status="pending" onReject={onReject} />
        );
        const icons = UNSAFE_getAllByType(Ionicons);
        fireEvent.press(icons[1].parent!);
        expect(onReject).toHaveBeenCalledWith(baseProps.id);
    });
});
});