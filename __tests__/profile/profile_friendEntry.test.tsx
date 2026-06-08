jest.mock('expo-image', () => {
    const React = require('react');
    return {
        Image: (props: any) => React.createElement('Image', props),
    };
});

jest.mock('@/assets/images/FriendPic.gif', () => 'mocked-gif', { virtual: true });

import FriendEntry from '@/components/profile/friend-entry';
import { render } from '@testing-library/react-native';
import { Image } from 'expo-image';
import React from 'react';

const baseProps = {
    name: 'Simon',
    id: 1234,
    profilePic: '@/assets/images/FriendPic.gif',
    xp: 0,
    level: 1,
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

    test('uses fallback image for unknown profilePic', () => {
        const { UNSAFE_getAllByType } = render(
            <FriendEntry {...baseProps} profilePic="@/assets/images/unknown.gif" />
        );
        const images = UNSAFE_getAllByType(Image);
        expect(images[0].props.source).toBe('mocked-gif');
    });

    test('uses correct image for known profilePic', () => {
        const { UNSAFE_getAllByType } = render(
            <FriendEntry {...baseProps} profilePic="@/assets/images/FriendPic.gif" />
        );
        const images = UNSAFE_getAllByType(Image);
        expect(images[0].props.source).toBe('mocked-gif');
    });
});