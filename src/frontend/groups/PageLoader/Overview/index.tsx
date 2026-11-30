'use client';

import { BackLink } from '@/frontend/BackLink';
import { CardGrid } from '@/frontend/groups/CardGrid';
import { EmptyMessage } from '@/frontend/groups/EmptyMessage';
import { Card } from '@/frontend/groups/PageLoader/Overview/Card';
import { CreateForm } from '@/frontend/groups/PageLoader/Overview/CreateForm';
import { InvitationPanel } from '@/frontend/groups/PageLoader/Overview/InvitationPanel';
import { useGroup } from '@/frontend/groups/Provider';
import { Section } from '@/frontend/groups/Section';
import { useLocalizedPath } from '@/frontend/i18n/hooks/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { Panel } from '@/frontend/Panel';
import { SidebarLayout } from '@/frontend/SidebarLayout';
import { Title } from '@/frontend/Title';
import { useCurrentUser } from '@/frontend/users/Provider';
import { useWishlists } from '@/frontend/wishlists/Provider';

export function Overview({ groupId }: { groupId: number }) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();
  const currentUser = useCurrentUser();
  const group = useGroup(groupId);
  const { wishlists } = useWishlists();
  const myWishlists = wishlists.filter(
    (wishlist) => wishlist.ownerId === currentUser?.id
  );
  const otherWishlists = wishlists.filter(
    (wishlist) => wishlist.ownerId !== currentUser?.id
  );

  return (
    <div className="flex flex-col gap-8">
      <BackLink href={localizePath('/')}>
        {translate('Back to my groups')}
      </BackLink>
      <SidebarLayout
        sidebar={
          <>
            <Panel title={translate('New list')}>
              <CreateForm />
            </Panel>
            <InvitationPanel groupId={groupId} />
          </>
        }
      >
        <Title>{group?.name}</Title>
        <Section headingId="my-wishlists" title={translate('My lists')}>
          {myWishlists.length === 0 && (
            <EmptyMessage>
              {translate("You don't have a list yet.")}
            </EmptyMessage>
          )}
          <CardGrid>
            {myWishlists.map((wishlist) => (
              <Card key={wishlist.id} wishlist={wishlist} />
            ))}
          </CardGrid>
        </Section>
        <Section
          headingId="other-wishlists"
          title={translate("Other people's lists")}
        >
          {otherWishlists.length === 0 && (
            <EmptyMessage>
              {translate('Nobody else has created a list yet.')}
            </EmptyMessage>
          )}
          <CardGrid>
            {otherWishlists.map((wishlist) => (
              <Card key={wishlist.id} wishlist={wishlist} />
            ))}
          </CardGrid>
        </Section>
      </SidebarLayout>
    </div>
  );
}
