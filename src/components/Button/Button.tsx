import { Button } from 'primereact/button';               

interface IProps {
    label: string;
} 

function ChButton(props: IProps) {
  return (
    <Button {...props} />
  );
}

export default ChButton;
