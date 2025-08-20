import {
  JumpRopeIcon,

} from 'vue-tabler-icons';
export interface menu {
  header?: string;
  title?: string;
  icon?: object;
  to?: string;
  divider?: boolean;
  chip?: string;
  chipColor?: string;
  chipVariant?: string;
  chipIcon?: string;
  children?: menu[];
  disabled?: boolean;
  type?: string;
  subCaption?: string;
}

const useSideBar = () => {

  const sidebarItem = [

    {
      title: 'داشبورد',
      icon: JumpRopeIcon,
    },
  ]

  return { sidebarItem };

};
export default useSideBar;
