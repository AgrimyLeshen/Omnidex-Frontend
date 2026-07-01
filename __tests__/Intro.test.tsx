/* eslint-env jest */

import { act } from 'react';
import renderer from 'react-test-renderer';
import Intro from '../app/(tabs)/home';

test('renders correctly', () => {
  let tree;
  
  act(() => {
    tree = renderer.create(<Intro />).toJSON();
  });

  expect(tree).toMatchSnapshot();
});