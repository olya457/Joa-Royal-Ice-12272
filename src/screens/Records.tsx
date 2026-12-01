import { ResponsiveGrid } from '../components/ui';
import React from 'react';
import { Share, Text, useWindowDimensions, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Gradient as LinearGradient } from '../components/ui';
import { Back, Button, colors, Icon, Page, Panel, s } from '../components/ui';
import { Props } from '../navigation/types';
import { perform, useApp } from '../state/AppContext';
import { money, sessionDate } from '../utils/booking';
export function ReceiptScreen({ route, navigation }: Props<'Receipt'>) {
  const { data, update } = useApp();
  const { width } = useWindowDimensions();
  const ticket =
    route.params.kind === 'ticket'
      ? data.tickets.find(item => item.id === route.params.id)
      : undefined;
  const order =
    route.params.kind === 'order'
      ? data.orders.find(item => item.id === route.params.id)
      : undefined;
  const record = ticket || order;
  if (!record) {
    return (
      <Page>
        <Text style={s.h2}>Record not found</Text>
        <Button title="Go back" onPress={() => navigation.goBack()} />
      </Page>
    );
  }
  const payload = JSON.stringify({
    version: 1,
    kind: route.params.kind,
    ...record,
  });
  return (
    <Page>
      <Back
        label={ticket ? 'Skating' : 'Cafe'}
        onPress={() =>
          navigation.popTo('Tabs', { screen: ticket ? 'Skating' : 'Cafe' })
        }
      />
      <LinearGradient
        colors={['#123959', '#091b30']}
        style={{
          borderRadius: 25,
          borderWidth: 1,
          borderColor: colors.border,
          padding: 24,
          gap: 22,
          alignItems: 'center',
        }}
      >
        <View
          style={{ padding: 19, backgroundColor: '#20577e', borderRadius: 40 }}
        >
          <Icon name="check" size={27} />
        </View>
        <Text style={s.label}>
          Your {ticket ? 'ice experience' : 'cafe order'}
        </Text>
        <Text style={[s.h2, { textAlign: 'center' }]}>
          {ticket
            ? 'Your ticket has been saved'
            : 'Your order has been created'}
        </Text>
        <Text style={[s.body, { textAlign: 'center' }]}>
          Saved on this device. Confirm with venue staff before entry or
          collection.
        </Text>
        <View
          style={{ backgroundColor: 'white', padding: 18, borderRadius: 22 }}
        >
          <QRCode
            value={payload}
            size={Math.max(140, Math.min(width - 132, 240))}
            ecl="M"
          />
        </View>
        <Text
          selectable
          style={[s.small, { letterSpacing: 1, textAlign: 'center' }]}
        >
          {record.id}
        </Text>
        <Button
          secondary
          title={ticket ? 'Share Ticket' : 'Share Order'}
          onPress={() =>
            perform(async () => {
              await Share.share({
                message: `${ticket ? ticket.name : 'Winter Cafe'}\n${
                  ticket
                    ? `${ticket.date} · ${ticket.time} · ${ticket.guests} guests`
                    : order!.items
                        .map(item => `${item.quantity} × ${item.name}`)
                        .join('\n')
                }\n${money(record.total)}\nReference: ${
                  record.id
                }\nSaved locally; confirmation by venue required.`,
              });
            })
          }
        />
        <Panel style={{ width: '100%', backgroundColor: '#081a2e' }}>
          <Text style={s.h3}>{ticket ? ticket.name : 'Winter Cafe'}</Text>
          {ticket ? (
            <>
              <Text style={s.body}>
                {ticket.date} · {ticket.time}
              </Text>
              <Text style={s.body}>{ticket.guests} guests</Text>
            </>
          ) : (
            <>
              <Text style={s.body}>
                {new Date(order!.created).toLocaleString()}
              </Text>
              {order!.items.map(item => (
                <Text key={item.id} style={s.body}>
                  {item.quantity} × {item.name}
                </Text>
              ))}
              <Text style={s.body}>
                {order!.pickup}
                {order!.table ? ` · Table ${order!.table}` : ''}
              </Text>
            </>
          )}
          <View style={s.divider} />
          <View style={s.between}>
            <Text style={s.h3}>Total</Text>
            <Text style={s.h3}>{money(record.total)}</Text>
          </View>
        </Panel>
        {ticket && (
          <View style={{ width: '100%' }}>
            <Button
              secondary
              title={ticket.used ? 'Marked as Used · Undo' : 'Mark as Used'}
              onPress={() =>
                perform(() =>
                  update(value => ({
                    ...value,
                    tickets: value.tickets.map(entry =>
                      entry.id === ticket.id
                        ? { ...entry, used: !entry.used }
                        : entry,
                    ),
                  })),
                )
              }
            />
          </View>
        )}
        <View style={{ width: '100%' }}>
          <Button
            title={ticket ? 'View My Tickets' : 'View My Orders'}
            onPress={() => navigation.navigate(ticket ? 'Tickets' : 'Orders')}
          />
        </View>
      </LinearGradient>
    </Page>
  );
}
export function TicketsScreen({ navigation }: Props<'Tickets'>) {
  const { data } = useApp();
  const groups = ['Upcoming', 'Used', 'Expired'];
  return (
    <Page>
      <Back label="Skating" onPress={() => navigation.goBack()} />
      <Text style={s.label}>Your palace memories</Text>
      <Text style={s.h2}>My Tickets</Text>
      <Text style={s.body}>Your saved tickets are stored on this device.</Text>
      <ResponsiveGrid>
        {groups.map(group => {
          const tickets = data.tickets.filter(
            ticket =>
              (ticket.used
                ? 'Used'
                : sessionDate(ticket.date, ticket.time).getTime() > Date.now()
                ? 'Upcoming'
                : 'Expired') === group,
          );
          return (
            <View key={group} style={{ gap: 15 }}>
              <Text style={s.h3}>
                {group} Tickets {tickets.length}
              </Text>
              {!tickets.length && (
                <Panel>
                  <Text style={s.body}>
                    No {group.toLowerCase()} tickets yet.
                  </Text>
                </Panel>
              )}
              {tickets.map(ticket => (
                <Panel key={ticket.id}>
                  <Text style={s.label}>{group}</Text>
                  <Text style={s.h3}>{ticket.name}</Text>
                  <Text style={s.body}>
                    {ticket.date} · {ticket.time} · {ticket.guests} guests
                  </Text>
                  <Text style={s.h3}>{money(ticket.total)}</Text>
                  <Button
                    secondary
                    title="View QR"
                    onPress={() =>
                      navigation.navigate('Receipt', {
                        id: ticket.id,
                        kind: 'ticket',
                      })
                    }
                  />
                </Panel>
              ))}
            </View>
          );
        })}
      </ResponsiveGrid>
    </Page>
  );
}
export function OrdersScreen({ navigation }: Props<'Orders'>) {
  const { data } = useApp();
  return (
    <Page>
      <Back label="Cafe" onPress={() => navigation.goBack()} />
      <Text style={s.label}>Your delicious moments</Text>
      <Text style={s.h2}>My Orders</Text>
      {!data.orders.length && (
        <Panel>
          <Text style={s.body}>No orders yet.</Text>
          <Button
            title="Explore the menu"
            onPress={() => navigation.popTo('Tabs', { screen: 'Cafe' })}
          />
        </Panel>
      )}
      <ResponsiveGrid>
        {data.orders.map(order => (
          <Panel key={order.id}>
            <Text style={s.h3}>Winter Cafe · {money(order.total)}</Text>
            <Text style={s.body}>
              {new Date(order.created).toLocaleString()}
            </Text>
            <Text style={s.body}>
              {order.items
                .map(item => `${item.quantity} × ${item.name}`)
                .join('\n')}
            </Text>
            <Text style={s.body}>
              {order.pickup}
              {order.table ? ` · Table ${order.table}` : ''}
            </Text>
            <Button
              title="View Order QR"
              secondary
              onPress={() =>
                navigation.navigate('Receipt', { kind: 'order', id: order.id })
              }
            />
          </Panel>
        ))}
      </ResponsiveGrid>
    </Page>
  );
}
