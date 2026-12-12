import { BoxRenderable, createCliRenderer } from '@opentui/core';
export const initRenderer = async function () {
    const renderer = await createCliRenderer({ exitOnCtrlC: false });
    return renderer;
};
export const Body = function (renderer) {
    const Body = new BoxRenderable(renderer, {
        id: 'Body',
        flexDirection: 'column',
        paddingY: 1,
        paddingX: 2,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 1,
    });
    return Body;
};
