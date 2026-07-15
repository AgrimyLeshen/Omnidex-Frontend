import { ThemedText } from '@/components/themed-text';
import { render } from '@testing-library/react-native';
import React from 'react';

jest.mock('@/hooks/use-theme-color', () => ({
    useThemeColor: jest.fn(() => '#000000'),
}));

import { useThemeColor } from '@/hooks/use-theme-color';
const mockUseThemeColor = useThemeColor as jest.Mock;

beforeEach(() => {
    mockUseThemeColor.mockClear();
    mockUseThemeColor.mockReturnValue('#000000');
});

describe('ThemedText', () => {

    test('renders without crashing', () => {
        expect(() => render(<ThemedText>Hello</ThemedText>)).not.toThrow();
    });

    test('renders children correctly', () => {
        const { getByText } = render(<ThemedText>Test Text</ThemedText>);
        expect(getByText('Test Text')).toBeTruthy();
    });

    test('applies default style when no type is provided', () => {
        const { getByText } = render(<ThemedText>Default</ThemedText>);
        const el = getByText('Default');
        const flat = Array.isArray(el.props.style)
            ? Object.assign({}, ...el.props.style.filter(Boolean))
            : el.props.style;
        expect(flat.fontSize).toBe(16);
        expect(flat.lineHeight).toBe(24);
    });

    test('applies title styles when type="title"', () => {
        const { getByText } = render(<ThemedText type="title">Title</ThemedText>);
        const el = getByText('Title');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.fontSize).toBe(32);
        expect(flat.lineHeight).toBe(42);
    });

    test('applies defaultSemiBold styles when type="defaultSemiBold"', () => {
        const { getByText } = render(<ThemedText type="defaultSemiBold">SemiBold</ThemedText>);
        const el = getByText('SemiBold');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.fontSize).toBe(16);
        expect(flat.lineHeight).toBe(24);
    });

    test('applies subtitle styles when type="subtitle"', () => {
        const { getByText } = render(<ThemedText type="subtitle">Subtitle</ThemedText>);
        const el = getByText('Subtitle');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.fontSize).toBe(20);
    });

    test('applies link styles when type="link"', () => {
        const { getByText } = render(<ThemedText type="link">Link</ThemedText>);
        const el = getByText('Link');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.fontSize).toBe(16);
        expect(flat.lineHeight).toBe(30);
        expect(flat.color).toBe('#0a7ea4');
    });

    test('does not apply title style when type="default"', () => {
        const { getByText } = render(<ThemedText type="default">Text</ThemedText>);
        const el = getByText('Text');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.fontSize).not.toBe(32);
    });

    test('does not apply link color when type="default"', () => {
        const { getByText } = render(<ThemedText type="default">Text</ThemedText>);
        const el = getByText('Text');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.color).not.toBe('#0a7ea4');
    });
    
    test('calls useThemeColor with provided lightColor and darkColor', () => {
        render(<ThemedText lightColor="#fff" darkColor="#000">Themed</ThemedText>);
        expect(mockUseThemeColor).toHaveBeenCalledWith(
            { light: '#fff', dark: '#000' },
            'text'
        );
    });

    test('applies color returned by useThemeColor', () => {
        mockUseThemeColor.mockReturnValue('#ff0000');
        const { getByText } = render(<ThemedText>Colored</ThemedText>);
        const el = getByText('Colored');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.color).toBe('#ff0000');
    });

    // --- Custom style passthrough ---

    test('merges custom style prop', () => {
        const { getByText } = render(
            <ThemedText style={{ marginTop: 99 }}>Styled</ThemedText>
        );
        const el = getByText('Styled');
        const flat = Object.assign({}, ...el.props.style.filter(Boolean));
        expect(flat.marginTop).toBe(99);
    });

    test('custom style overrides type style', () => {
        const { getByText } = render(
            <ThemedText type="default" style={{ fontSize: 42 }}>Override</ThemedText>
        );
        const el = getByText('Override');
        const styles: any[] = el.props.style.filter(Boolean);
        const last = styles[styles.length - 1];
        expect(last.fontSize).toBe(42);
    });

    test('forwards extra TextProps (numberOfLines)', () => {
        const { getByText } = render(
            <ThemedText numberOfLines={2}>Clipped</ThemedText>
        );
        expect(getByText('Clipped').props.numberOfLines).toBe(2);
    });

    test('forwards testID prop', () => {
        const { getByTestId } = render(
            <ThemedText testID="my-text">ID Text</ThemedText>
        );
        expect(getByTestId('my-text')).toBeTruthy();
    });
});