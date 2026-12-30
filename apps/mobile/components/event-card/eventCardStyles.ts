import { radius, spacing, typography } from '@lel/design';
import { StyleSheet } from 'react-native';

export const eventCardStyles = StyleSheet.create({
  selectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  selectionControl: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 13,
  },
  selectionCard: {
    flex: 1,
  },
  swipeAction: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    borderRadius: radius.sm,
  },
  swipeActionText: {
    ...typography.caption,
    fontWeight: '700',
  },
  card: {
    minHeight: 50,
    position: 'relative',
    paddingTop: spacing[2],
    gap: spacing[2],
  },
  ordinaryCard: {
    paddingBottom: 24,
  },
  expandedCard: {
    paddingHorizontal: spacing[2],
    borderRadius: radius.sm,
  },
  notableCard: {
    paddingBottom: 30,
  },
  majorCard: {
    paddingBottom: 38,
    gap: spacing[3],
  },
  turningPointCard: {
    paddingBottom: 46,
    gap: spacing[3],
  },
  turningPointInnerBorder: {
    position: 'absolute',
    top: 4,
    right: 4,
    bottom: 4,
    left: 8,
    borderWidth: 1,
    borderRadius: radius.sm,
  },
  headerRow: {
    gap: spacing[2],
  },
  title: {
    flexShrink: 1,
  },
  ordinaryTitle: {
    ...typography.body,
  },
  notableTitle: {
    fontSize: 17,
    lineHeight: 25,
    fontWeight: '500',
  },
  majorTitle: {
    fontSize: 23,
    lineHeight: 31,
    fontWeight: '600',
  },
  turningPointTitle: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '500',
  },
  headerMeta: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  date: {
    ...typography.caption,
  },
  significanceMarker: {
    height: 3,
    flexDirection: 'row',
    gap: 2,
  },
  significanceSegment: {
    width: 8,
    height: 2,
    borderRadius: 1,
  },
  previewRow: {
    minHeight: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  metadataValues: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[1],
  },
  metadataText: {
    ...typography.caption,
  },
  expandButton: {
    minHeight: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    borderRadius: radius.sm,
    paddingHorizontal: spacing[1],
  },
  expandText: {
    ...typography.caption,
  },
  expandedContent: {
    borderTopWidth: 1,
    paddingTop: spacing[2],
    gap: spacing[1],
  },
  detailRow: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  detailLabel: {
    ...typography.caption,
    width: 80,
  },
  detailValue: {
    ...typography.caption,
    flex: 1,
  },
  notes: {
    ...typography.small,
    marginTop: spacing[1],
  },
  attachmentPreview: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    overflow: 'hidden',
    marginTop: spacing[2],
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing[1],
  },
  attachmentThumbnail: {
    width: 80,
    height: 58,
    borderRadius: radius.sm,
  },
  unavailableAttachmentThumbnail: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentSummary: {
    flex: 1,
    gap: 2,
    paddingRight: spacing[2],
  },
  attachmentFilename: {
    ...typography.small,
    fontWeight: '600',
  },
  attachmentCount: {
    ...typography.caption,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  locationText: {
    ...typography.caption,
  },
});
