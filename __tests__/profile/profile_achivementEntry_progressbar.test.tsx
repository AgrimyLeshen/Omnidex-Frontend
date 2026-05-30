import ProgressBar from "@/components/ui/progressBar";
import { render } from "@testing-library/react-native";

describe("progressbar", () => {

    test("renders ProgressBar without crashing", () => {
        const { toJSON } = render(
            <ProgressBar progress={50} isTaskDone={false} />
        );

        expect(toJSON()).toBeTruthy();
    });

    test("applies done style when task is completed", () => {
        const { getByTestId } = render(
            <ProgressBar progress={100} isTaskDone={true} />
        );

        const container = getByTestId("progress-container");

        const style = container.props.style;

        const styleObj = Array.isArray(style)
            ? style.find(s => s?.borderColor)
            : style;

        expect(styleObj.borderColor).toBe("rgb(126, 232, 102)");
    });

    test("applies not-done style when task is not completed", () => {
        const { getByTestId } = render(
            <ProgressBar progress={50} isTaskDone={false} />
        );

        const container = getByTestId("progress-container");

        const style = container.props.style;

        const styleObj = Array.isArray(style)
            ? style.find(s => s?.borderColor)
            : style;

        expect(styleObj.borderColor).toBe("#0AF");
    });

    test("calculates progress width correctly", () => {
        const { getByTestId } = render(
            <ProgressBar progress={50} isTaskDone={false} />
        );

        const bar = getByTestId("progress-bar");

        const style = bar.props.style;

        const styleObj = Array.isArray(style)
            ? style.find(s => s?.width !== undefined)
            : style;

        expect(styleObj.width).toBe("50%");
    });

    test("handles 0 progress correctly", () => {
        const { getByTestId } = render(
            <ProgressBar progress={0} isTaskDone={false} />
        );

        const bar = getByTestId("progress-bar");

        const style = bar.props.style;

        const styleObj = Array.isArray(style)
            ? style.find(s => s?.width !== undefined)
            : style;

        expect(styleObj.width).toBe("0%");
    });

    test("handles full progress correctly", () => {
        const { getByTestId } = render(
            <ProgressBar progress={100} isTaskDone={false} />
        );

        const bar = getByTestId("progress-bar");

        const style = bar.props.style;

        const styleObj = Array.isArray(style)
            ? style.find(s => s?.width !== undefined)
            : style;

        expect(styleObj.width).toBe("100%");
    });

});