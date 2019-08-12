import React from 'react';
import styled, {keyframes} from 'styled-components';
import {Box} from 'grommet';

const Pulse = keyframes`
  0% {
    opacity: 1;
    transform: scale(1);
  }
  50%{
    opacity: 0.5;
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const Icon = styled(Box)`
    width: 24px;
    height: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    svg{
        width: 18px;
        height: 18px;
        path{
          fill ${props => props.fill};
        }
    }
    svg g path{
        animation: ${props => (props.loading ? Pulse: "none")} 2s infinite;
        transform-origin: 50%;
    }
    svg g path:nth-child(1){
        animation-delay: 0.2s;
    }
    svg g path:nth-child(1){
        animation-delay: 0.4s;
    }
    svg g path:nth-child(1){
        animation-delay: 0.6s;
    }
`;

const DatawalletIcon = (props) => (
                <Icon {...props}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 16.33 25.57"
                        >
                            <g id="Layer_1-2" data-name="Layer 1">
                                <path d="M15.67,25.57a.69.69,0,0,1-.34-.09L8.27,21.41a.67.67,0,0,1,0-1.16l7.06-4.08a.67.67,0,0,1,.67,0,.68.68,0,0,1,.33.58v8.16a.68.68,0,0,1-.33.57A.66.66,0,0,1,15.67,25.57Z" />
                                <path d="M.67,17.43a.69.69,0,0,1-.34-.09A.68.68,0,0,1,0,16.76V8.6A.68.68,0,0,1,.33,8,.67.67,0,0,1,1,8l7.06,4.08a.63.63,0,0,1,.33.57.66.66,0,0,1-.33.58L1,17.34A.66.66,0,0,1,.67,17.43Z" />
                                <path d="M15.67,9.49a.69.69,0,0,1-.34-.09L8.27,5.32a.67.67,0,0,1,0-1.15L15.33.09a.67.67,0,0,1,.67,0,.68.68,0,0,1,.33.58V8.82A.68.68,0,0,1,16,9.4.66.66,0,0,1,15.67,9.49Z" />
                            </g>
                        </svg>
                    </Icon>
);

const BlockChainIcon = (props) => (
                <Icon {...props}>
                        <svg
                            id="baseline-link-24px"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                        >
                            <g
                                id="Layer_1-3"
                                data-name="Layer 2"
                                transform="translate(-4.971 12) rotate(-45)"
                            >
                                <path
                                    id="Path_336"
                                    data-name="Path 336"
                                    d="M3.9,12A3.1,3.1,0,0,1,7,8.9h4V7H7A5,5,0,0,0,7,17h4V15.1H7A3.1,3.1,0,0,1,3.9,12ZM8,13h8V11H8Zm9-6H13V8.9h4a3.1,3.1,0,1,1,0,6.2H13V17h4A5,5,0,0,0,17,7Z"
                                />
                            </g>
                        </svg>
                    </Icon>
);


export {
  DatawalletIcon,
  BlockChainIcon,
};
