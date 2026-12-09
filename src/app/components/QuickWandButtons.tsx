import styled from 'styled-components';
import { useAppDispatch } from '../redux/hooks';
import { setWand } from '../redux/wandSlice';
import { quickWands } from '../redux/quickWands';
import { defaultWand } from '../redux/presets';

const StyledColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 4px;
  padding: 4px;
  background-color: #333;
`;

const StyledButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 30px;
  padding: 0;
  border: 1px solid #777;
  border-radius: 3px;
  background-color: #444;
  cursor: pointer;

  &:hover {
    border-color: #ddd;
    background-color: #555;
  }

  &:active {
    background-color: #666;
  }
`;

const StyledIcon = styled.img`
  width: 52px;
  height: auto;
  image-rendering: pixelated;
  pointer-events: none;
`;

const StyledDivider = styled.div`
  width: 80%;
  height: 1px;
  margin: 2px 0;
  background-color: #777;
`;

export function QuickWandButtons() {
  const dispatch = useAppDispatch();

  return (
    <StyledColumn aria-label="Quick wands">
      {quickWands.map((quickWand) => (
        <StyledButton
          key={quickWand.name}
          type="button"
          title={quickWand.tooltip}
          aria-label={quickWand.name}
          onClick={() =>
            // fresh wand: stats from the wiki, deck emptied
            dispatch(setWand({ wand: { ...quickWand.wand }, spells: [] }))
          }
        >
          <StyledIcon src={quickWand.icon} alt={quickWand.name} />
        </StyledButton>
      ))}
      <StyledDivider />
      <StyledButton
        type="button"
        title="Reset — default wand stats, empty deck"
        aria-label="Reset wand"
        onClick={() =>
          dispatch(setWand({ wand: { ...defaultWand }, spells: [] }))
        }
      >
        <StyledIcon
          src="/data/ui_gfx/gun_actions/reset.png"
          alt="Reset"
          style={{ width: '24px' }}
        />
      </StyledButton>
    </StyledColumn>
  );
}
