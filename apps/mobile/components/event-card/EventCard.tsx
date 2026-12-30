import { eventColors } from '@lel/design';
import { useTheme } from '@lel/design/useTheme';
import { useRouter } from 'expo-router';
import { Check, Copy, Trash2 } from 'lucide-react-native';
import { useCallback, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useEventDeletion } from '../event-deletion/EventDeletionProvider';
import { confirmEventDeletion } from '../event-deletion/confirmEventDeletion';
import SwipeReveal, { closeOpenSwipe } from '../ui/SwipeReveal';
import { useAppToast } from '../ui/AppToastProvider';
import EventCardContent from './EventCardContent';
import TimelineAttachmentViewer from './TimelineAttachmentViewer';
import { eventCardStyles as styles } from './eventCardStyles';
import type { EventListItem } from '@/data/repositories';

type EventCardProps = {
  event: EventListItem;
  hasConflicts?: boolean;
  isSelected?: boolean;
  selectionMode?: boolean;
  onSelect?: () => void;
};

export default function EventCard({
  event,
  hasConflicts = false,
  isSelected = false,
  selectionMode = false,
  onSelect,
}: EventCardProps) {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { deleteEvent } = useEventDeletion();
  const { showToast } = useAppToast();
  const suppressNextOpenRef = useRef(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [attachmentId, setAttachmentId] = useState<string | null>(null);
  const [hasTitleOverflow, setHasTitleOverflow] = useState(false);

  const significance = event.event.significance;
  const hasExpandableContent =
    hasTitleOverflow ||
    event.tags.length > 2 ||
    event.people.length > 2 ||
    Boolean(event.event.notesPreview);

  const handleTitleOverflowChange = useCallback((hasOverflow: boolean) => {
    setHasTitleOverflow(hasOverflow);
  }, []);

  const openEvent = () => {
    if (suppressNextOpenRef.current) {
      suppressNextOpenRef.current = false;
      return;
    }

    if (closeOpenSwipe()) return;

    if (selectionMode) {
      onSelect?.();
      return;
    }

    router.navigate({
      pathname: '/[eventId]',
      params: { eventId: event.event.id },
    });
  };

  const startSelection = () => {
    suppressNextOpenRef.current = true;
    onSelect?.();
  };

  const duplicateEvent = () => {
    closeOpenSwipe();
    router.push({
      pathname: '/new',
      params: { duplicateFrom: event.event.id },
    });
  };

  return (
    <View style={{ paddingLeft: 32, position: 'relative' }}>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 7,
          top: 0,
          bottom: 0,
          width: 1,
          backgroundColor: colors.border,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 3,
          top: 14,
          width: 9,
          height: 9,
          borderRadius: significance === 'turning-point' ? 1 : 5,
          transform:
            significance === 'turning-point'
              ? [{ rotate: '45deg' }]
              : undefined,
          backgroundColor: event.category
            ? eventColors[event.category.color][isDark ? 'dark' : 'light']
            : colors.textMuted,
        }}
      />
      <View style={selectionMode && styles.selectionRow}>
        {selectionMode && (
          <Pressable
            accessibilityLabel={`${isSelected ? 'Deselect' : 'Select'} ${event.event.title}`}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isSelected }}
            hitSlop={8}
            onPress={onSelect}
            style={[
              styles.selectionControl,
              {
                backgroundColor: isSelected ? colors.primary : colors.bg,
                borderColor: isSelected ? colors.primary : colors.borderStrong,
              },
            ]}
          >
            {isSelected && (
              <Check color={colors.onPrimary} size={16} strokeWidth={3} />
            )}
          </Pressable>
        )}
        <View style={selectionMode && styles.selectionCard}>
          <SwipeReveal
            enabled={!selectionMode}
            leftActionWidth={88}
            leftAction={
              selectionMode ? null : (
                <Pressable
                  accessibilityLabel={`Duplicate ${event.event.title}`}
                  accessibilityRole="button"
                  onPress={duplicateEvent}
                  style={({ pressed }) => [
                    styles.swipeAction,
                    {
                      backgroundColor: pressed
                        ? colors.primaryPressed
                        : colors.primary,
                    },
                  ]}
                >
                  <Copy color={colors.onPrimary} size={19} strokeWidth={2} />
                  <Text
                    style={[
                      styles.swipeActionText,
                      { color: colors.onPrimary },
                    ]}
                  >
                    Duplicate
                  </Text>
                </Pressable>
              )
            }
            rightActionWidth={80}
            rightAction={
              selectionMode ? null : (
                <Pressable
                  accessibilityLabel={`Delete ${event.event.title}`}
                  accessibilityRole="button"
                  onPress={() =>
                    confirmEventDeletion(event.event.title, () => {
                      void deleteEvent(event.event).catch(() => {
                        showToast({
                          message:
                            'The event was not deleted. Please try again.',
                          kind: 'error',
                        });
                      });
                    })
                  }
                  style={({ pressed }) => [
                    styles.swipeAction,
                    {
                      backgroundColor: pressed
                        ? colors.destructiveSurfacePressed
                        : colors.destructiveSurface,
                    },
                  ]}
                >
                  <Trash2
                    color={colors.onDestructive}
                    size={19}
                    strokeWidth={2}
                  />
                  <Text
                    style={[
                      styles.swipeActionText,
                      { color: colors.onDestructive },
                    ]}
                  >
                    Delete
                  </Text>
                </Pressable>
              )
            }
          >
            <EventCardContent
              event={event}
              hasConflicts={hasConflicts}
              significance={significance}
              colors={colors}
              isDark={isDark}
              hasExpandableContent={hasExpandableContent}
              isExpanded={isExpanded}
              onLongPress={selectionMode ? undefined : startSelection}
              onOpen={openEvent}
              onOpenAttachment={(id) => {
                if (closeOpenSwipe()) return;
                if (selectionMode) onSelect?.();
                else setAttachmentId(id);
              }}
              onToggleExpanded={
                selectionMode
                  ? () => onSelect?.()
                  : () => setIsExpanded((current) => !current)
              }
              onTitleOverflowChange={handleTitleOverflowChange}
            />
          </SwipeReveal>
        </View>
      </View>
      {attachmentId !== null && (
        <TimelineAttachmentViewer
          eventId={event.event.id}
          attachmentId={attachmentId}
          onClose={() => setAttachmentId(null)}
        />
      )}
    </View>
  );
}
