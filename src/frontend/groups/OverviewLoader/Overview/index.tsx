'use client';

import { CardGrid } from '@/frontend/groups/CardGrid';
import { EmptyMessage } from '@/frontend/groups/EmptyMessage';
import { Card } from '@/frontend/groups/OverviewLoader/Overview/Card';
import { CreateForm } from '@/frontend/groups/OverviewLoader/Overview/CreateForm';
import { useGroups } from '@/frontend/groups/Provider';
import { Section } from '@/frontend/groups/Section';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { Panel } from '@/frontend/Panel';
import { SidebarLayout } from '@/frontend/SidebarLayout';

export function Overview() {
  const translate = useTranslate();
  const { groups } = useGroups();

  return (
    <SidebarLayout
      sidebar={
        <Panel title={translate('New group')}>
          <CreateForm />
        </Panel>
      }
    >
      <Section headingId="my-groups" title={translate('My groups')}>
        {groups.length === 0 && (
          <EmptyMessage>
            {translate(
              'You are not in any group. Create one, or ask a loved one for an invitation link.'
            )}
          </EmptyMessage>
        )}
        <CardGrid>
          {groups.map((group) => (
            <Card group={group} key={group.id} />
          ))}
        </CardGrid>
      </Section>
    </SidebarLayout>
  );
}
