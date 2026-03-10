import { useForm } from "react-hook-form";
import { AppConfigStore } from "@/shared/config/appConfig";
import { buildPlatformPayload } from "@/shared/platform/linkBuilder";
import { platformBridge } from "@/shared/platform/platformBridge";
import { tracker } from "@/shared/tracking/tracker";
import { Button } from "@/shared/ui/button/Button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form/Form";
import { Input } from "@/shared/ui/form/Input";
import { Textarea } from "@/shared/ui/form/Textarea";
import { message } from "@/shared/ui/message";
import { buildThumbnail } from "@/shared/utils/thumbnail";
import { stringTemplate } from "@/shared/utils/stringTemplate";

type PlaygroundForm = {
  eventId: string;
  title: string;
  content: string;
};

/**
 * 共享模块演示页。
 * 用来验证表单、埋点、平台桥接和工具函数是否工作正常。
 */
export function PlaygroundPage() {
  const form = useForm<PlaygroundForm>({
    defaultValues: {
      eventId: "activity_demo_click",
      title: "模板演示活动",
      content: "这是一个可以直接二次开发的新活动模板。",
    },
  });

  const previewText = stringTemplate("活动：{title}，说明：{content}", {
    title: form.watch("title"),
    content: form.watch("content"),
  });

  const thumbnailPreview = buildThumbnail(
    "https://up5.nosdn.127.net/demo/activity-cover.png",
    {
      width: 480,
      isWebp: true,
    }
  );

  function onSubmit(values: PlaygroundForm) {
    tracker.track(values.eventId, {
      title: values.title,
      contentLength: values.content.length,
    });
    message.success("埋点事件已输出到控制台。");
  }

  return (
    <main className="page-shell">
      <section className="section-block">
        <div className="section-head">
          <h2>共享模块 Playground</h2>
        </div>

        <div className="playground-grid">
          <article className="info-card">
            <h3>表单与埋点</h3>
            <Form {...form}>
              <form className="demo-form" onSubmit={form.handleSubmit(onSubmit)}>
                <FormField
                  control={form.control}
                  name="eventId"
                  rules={{ required: "事件 ID 不能为空" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>事件 ID</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入事件 ID" {...field} />
                      </FormControl>
                      <FormDescription>用于模拟业务埋点调用。</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="title"
                  rules={{ required: "活动标题不能为空" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>活动标题</FormLabel>
                      <FormControl>
                        <Input placeholder="请输入活动标题" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="content"
                  rules={{ required: "活动说明不能为空" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>活动说明</FormLabel>
                      <FormControl>
                        <Textarea rows={5} placeholder="请输入说明" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="playground-actions">
                  <Button type="submit">触发埋点</Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => message.info("消息组件工作正常")}
                  >
                    显示消息
                  </Button>
                </div>
              </form>
            </Form>
          </article>

          <article className="info-card">
            <h3>平台桥接与工具函数</h3>
            <div className="playground-preview">
              <div>
                <span className="preview-label">字符串模板结果</span>
                <pre>{previewText}</pre>
              </div>

              <div>
                <span className="preview-label">缩略图 URL</span>
                <pre>{thumbnailPreview}</pre>
              </div>

              <div>
                <span className="preview-label">平台 Payload 示例</span>
                <pre>
                  {buildPlatformPayload({
                    link_type: 21,
                    width: 1240,
                    height: 860,
                    url: AppConfigStore.platformOrigin,
                  })}
                </pre>
              </div>
            </div>

            <div className="playground-actions">
              <Button
                variant="ghost"
                onClick={() => platformBridge.openActivityWindow(AppConfigStore.platformOrigin)}
              >
                打开平台窗口
              </Button>
              <Button
                variant="ghost"
                onClick={() => platformBridge.openExternal(AppConfigStore.mallOrigin)}
              >
                打开外部链接
              </Button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

