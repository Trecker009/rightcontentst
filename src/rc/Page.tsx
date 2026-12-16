import type {ReactNode} from 'react';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';

/** Page frame: one content width and one padding for every screen. */
export function Page({children, width = 1080}: {children: ReactNode; width?: number}) {
  const isPhone = useMediaQuery('(max-width: 640px)');
  return (
    <Layout
      height="fill"
      contentWidth={width}
      content={
        <LayoutContent padding={isPhone ? 4 : 6}>
          <VStack gap={6}>{children}</VStack>
        </LayoutContent>
      }
    />
  );
}
