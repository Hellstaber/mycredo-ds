import type * as React from 'react';

export type IconName = 'home' | 'more' | 'transfer' | 'card' | 'star' | 'hub' | 'info' | 'error' | 'chevron-left' | 'chevron-down' | 'chevron-up' | 'chevron-right' | 'check' | 'check-filled' | 'close' | 'add' | 'minus' | 'eye' | 'eye-off' | 'search' | 'copy' | 'lock' | 'person' | 'filter' | 'edit' | 'clock' | 'arrow-outward' | 'arrow-inward' | 'credo-logo' | 'notification' | 'bank' | 'document';
type IconLike = IconName | React.ReactNode;

export interface IconProps { name: IconName; size?: number; color?: string; title?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ButtonProps { variant?: 'primary' | 'secondary' | 'destructive' | 'text'; size?: 'large' | 'medium' | 'small'; iconStart?: IconLike; iconEnd?: IconLike; fullWidth?: boolean; disabled?: boolean; type?: 'button' | 'submit'; onClick?: () => void; children?: React.ReactNode; className?: string }
export declare function Button(props: ButtonProps): React.ReactElement;

export interface IconButtonProps { icon: IconLike; label: string; variant?: 'primary' | 'secondary'; size?: 'large' | 'medium' | 'small'; disabled?: boolean; onClick?: () => void; className?: string }
export declare function IconButton(props: IconButtonProps): React.ReactElement;

export interface InputFieldProps { label: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; helper?: string; error?: boolean | string; disabled?: boolean; iconStart?: IconLike; iconEnd?: IconLike; type?: string; inputMode?: string; multiline?: boolean; rows?: number; className?: string }
export declare function InputField(props: InputFieldProps): React.ReactElement;

export interface OtpInputProps { length?: number; value?: string; defaultValue?: string; onChange?: (code: string) => void; error?: boolean; disabled?: boolean; label?: string; className?: string }
export declare function OtpInput(props: OtpInputProps): React.ReactElement;

export interface AmountInputProps { label?: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; currency?: string; helper?: string; error?: boolean | string; className?: string }
export declare function AmountInput(props: AmountInputProps): React.ReactElement;

export interface CheckboxProps { label?: React.ReactNode; description?: React.ReactNode; checked?: boolean; defaultChecked?: boolean; onChange?: (checked: boolean) => void; disabled?: boolean; className?: string }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

export interface RadioProps { name?: string; value?: string; checked?: boolean; onChange?: (value: string) => void; label?: React.ReactNode; description?: React.ReactNode; disabled?: boolean; className?: string }
export declare function Radio(props: RadioProps): React.ReactElement;
export type RadioBoxProps = RadioProps;
export declare function RadioBox(props: RadioBoxProps): React.ReactElement;

export interface SwitchProps { checked?: boolean; defaultChecked?: boolean; onChange?: (on: boolean) => void; label?: React.ReactNode; ariaLabel?: string; disabled?: boolean; className?: string }
export declare function Switch(props: SwitchProps): React.ReactElement;

export interface BadgeProps { size?: 'large' | 'small'; filled?: boolean; stroke?: boolean; iconStart?: IconLike; iconEnd?: IconLike; disabled?: boolean; onClick?: () => void; children?: React.ReactNode; className?: string }
export declare function Badge(props: BadgeProps): React.ReactElement;

export interface StatusBadgeProps { tone?: 'positive' | 'neutral' | 'informative' | 'warning' | 'negative'; size?: 'medium' | 'small'; icon?: IconLike | false; children?: React.ReactNode; className?: string }
export declare function StatusBadge(props: StatusBadgeProps): React.ReactElement;

export interface InlineFeedbackProps { tone?: 'info' | 'success' | 'warning' | 'negative'; icon?: IconLike; children?: React.ReactNode; className?: string }
export declare function InlineFeedback(props: InlineFeedbackProps): React.ReactElement;

export interface SmallFeedbackProps { tone?: 'info' | 'success' | 'warning' | 'error'; icon?: IconLike; children?: React.ReactNode; className?: string }
export declare function SmallFeedback(props: SmallFeedbackProps): React.ReactElement;

export interface AvatarProps { name?: string; src?: string; size?: number; className?: string }
export declare function Avatar(props: AvatarProps): React.ReactElement;
export interface ListSlotProps { type?: 'icon' | 'logo' | 'image' | 'avatar' | 'label' | 'bigger-icon'; icon?: IconName; src?: string; name?: string; label?: React.ReactNode; size?: number; tone?: 'secondary' | 'neutral' }
export declare function ListSlot(props: ListSlotProps): React.ReactElement;
export interface HeaderAction { icon: IconLike; label: string; onClick?: () => void }
export interface NavigationBarProps { variant?: 'home' | 'large' | 'default' | 'page'; title?: React.ReactNode; subtitle?: React.ReactNode; name?: string; greeting?: string; avatar?: string; media?: React.ReactNode; actions?: HeaderAction[]; step?: number; steps?: number; onBack?: () => void }
export declare function NavigationBar(props: NavigationBarProps): React.ReactElement;
export interface TabBarProps { items: { icon: IconName; label: string; id?: string }[]; value?: number | string; onChange?: (id: number | string) => void }
export declare function TabBar(props: TabBarProps): React.ReactElement;
export interface TabsProps { items: (string | { label: string; dot?: boolean })[]; value?: number; defaultValue?: number; onChange?: (index: number) => void }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface SearchProps { value?: string; defaultValue?: string; onChange?: (v: string) => void; placeholder?: string }
export declare function Search(props: SearchProps): React.ReactElement;
export declare function ProgressBar(props: { value: number }): React.ReactElement;
export declare function CarouselDots(props: { count?: number; index?: number }): React.ReactElement;
export declare function Tooltip(props: { placement?: 'top' | 'bottom' | 'left' | 'right' | 'none'; children?: React.ReactNode }): React.ReactElement;
export interface DropdownRowProps { label: React.ReactNode; iconStart?: IconLike; iconEnd?: IconLike; checkable?: boolean; checked?: boolean; onClick?: () => void }
export declare function DropdownRow(props: DropdownRowProps): React.ReactElement;
export declare function Dropdown(props: { items: (string | DropdownRowProps)[]; checkable?: boolean }): React.ReactElement;
export declare function FilterChip(props: { iconStart?: IconLike; iconEnd?: IconName; active?: boolean; onClick?: () => void; children?: React.ReactNode }): React.ReactElement;
export declare function Accordion(props: { title: React.ReactNode; open?: boolean; defaultOpen?: boolean; onToggle?: (open: boolean) => void; children?: React.ReactNode }): React.ReactElement;
export declare function Alert(props: { tone?: 'success' | 'error' | 'warning' | 'info'; title?: React.ReactNode; icon?: IconName; onClose?: () => void; children?: React.ReactNode }): React.ReactElement;
export declare function Result(props: { tone?: 'success' | 'error' | 'warning' | 'info'; title?: React.ReactNode; icon?: IconName; children?: React.ReactNode }): React.ReactElement;
export interface ListItemProps { title?: React.ReactNode; description?: React.ReactNode; overline?: React.ReactNode; start?: React.ReactNode; end?: React.ReactNode; amount?: React.ReactNode; amountTone?: 'positive'; badge?: React.ReactNode; divider?: boolean; inset?: boolean; onClick?: () => void }
export declare function ListItem(props: ListItemProps): React.ReactElement;
export declare function Transaction(props: { type?: 'outcome' | 'income' | 'blocked'; title: React.ReactNode; amount: string; currency?: string; meta?: React.ReactNode; icon?: IconName; media?: string; blockedLabel?: string; onClick?: () => void }): React.ReactElement;
export declare function Contact(props: { name: string; description?: React.ReactNode; avatar?: string; onAction?: () => void; actionIcon?: IconName; actionLabel?: string }): React.ReactElement;
export declare function KeyValue(props: { label: React.ReactNode; value: React.ReactNode; divider?: boolean }): React.ReactElement;
export declare function SmallList(props: { onClick?: () => void; children?: React.ReactNode }): React.ReactElement;
export declare function Divider(props: { label?: React.ReactNode }): React.ReactElement;
export declare function Shortcut(props: { icon?: IconName; label: React.ReactNode; starred?: boolean; onClick?: () => void }): React.ReactElement;
export declare function FavouriteItem(props: { name: string; amount?: React.ReactNode; avatar?: string; onClick?: () => void }): React.ReactElement;
export declare function ContactVertical(props: { name: string; description?: React.ReactNode; avatar?: string; starred?: boolean; onClick?: () => void }): React.ReactElement;
export declare function News(props: { title: React.ReactNode; image?: string; badge?: React.ReactNode; seen?: boolean; onClick?: () => void }): React.ReactElement;
export declare function Template(props: { title: React.ReactNode; amount?: React.ReactNode; label?: React.ReactNode; icon?: IconName; unread?: boolean; onClick?: () => void }): React.ReactElement;
export declare function OperationItem(props: { icon?: IconName; label: React.ReactNode; badge?: React.ReactNode; onClick?: () => void }): React.ReactElement;
export declare function Widget(props: { title?: React.ReactNode; children?: React.ReactNode }): React.ReactElement;
export declare function NewOperationButton(props: { onClick?: () => void; children?: React.ReactNode }): React.ReactElement;
export interface EmptyAction { label: string; onClick?: () => void }
export declare function EmptyState(props: { icon?: IconName; title: React.ReactNode; primaryAction?: EmptyAction; secondaryAction?: EmptyAction; children?: React.ReactNode }): React.ReactElement;
export declare function Disclaimer(props: { title?: React.ReactNode; children?: React.ReactNode }): React.ReactElement;
export declare function CheckListItem(props: { title: React.ReactNode; description?: React.ReactNode; icon?: IconName }): React.ReactElement;
export declare function LoanCard(props: { title: React.ReactNode; amount?: React.ReactNode; date?: React.ReactNode; status?: 'accepted' | 'process' | 'rejected'; statusLabel?: string; icon?: IconName }): React.ReactElement;
export declare function ImageUpload(props: { state?: 'default' | 'loading' | 'uploaded'; label?: string; loadingLabel?: string; fileName?: string; onClick?: () => void }): React.ReactElement;
export declare function Schedule(props: { title: React.ReactNode; date?: React.ReactNode; rows?: [React.ReactNode, React.ReactNode][]; defaultOpen?: boolean }): React.ReactElement;
export declare function CardStatus(props: { status?: 'blocked' | 'inactive' | 'digital'; children?: React.ReactNode }): React.ReactElement;
export declare function AccountCard(props: { name: React.ReactNode; starred?: boolean; status?: React.ReactNode; balance: React.ReactNode; currencies?: React.ReactNode[] }): React.ReactElement;
export interface AccountRow { title: React.ReactNode; iban?: React.ReactNode; amount?: React.ReactNode; starred?: boolean; media?: React.ReactNode }
export declare function AccountOption(props: AccountRow & { selected?: boolean; onClick?: () => void }): React.ReactElement;
export declare function AccountSelect(props: { label?: React.ReactNode; value?: AccountRow; placeholder?: string; onClick?: () => void }): React.ReactElement;
export declare function CurrencyOption(props: { label: React.ReactNode; amount?: React.ReactNode; flag?: React.ReactNode; selected?: boolean; onClick?: () => void }): React.ReactElement;
export declare function SelectableCard(props: { title: React.ReactNode; amount?: React.ReactNode; rows?: [React.ReactNode, React.ReactNode][]; selected?: boolean; onClick?: () => void; children?: React.ReactNode }): React.ReactElement;
export declare function CategoryCard(props: { vertical?: boolean; icon?: IconName; title: React.ReactNode; description?: React.ReactNode; badge?: React.ReactNode; rates?: React.ReactNode[]; note?: React.ReactNode; onClick?: () => void }): React.ReactElement;
export declare function SummaryTiles(props: { items: { label: React.ReactNode; value: React.ReactNode; tone?: 'primary' | 'positive' }[] }): React.ReactElement;
export declare function DueRow(props: { title: React.ReactNode; description?: React.ReactNode; icon?: IconName; amount?: string; defaultChecked?: boolean }): React.ReactElement;

