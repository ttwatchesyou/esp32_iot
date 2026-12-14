"use client";

import { Button, Popover, Timeline } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";
import styled from "styled-components";
import { APP_VERSION, RELEASES } from "@/lib/releases";

const Content = styled.div`
  width: min(360px, calc(100vw - 48px));
  h3 { margin: 0 0 2px; font: 600 16px 'Prompt', sans-serif; }
  p { margin: 0 0 12px; font-size: 12px; color: ${({ theme }) => theme.muted}; }
  ul { margin: 6px 0 0; padding-left: 18px; font-size: 13px; line-height: 1.55; }
  .date { font-size: 12px; color: ${({ theme }) => theme.muted}; }
`;

export default function VersionInfo() {
  return (
    <Popover
      trigger="click"
      placement="bottomRight"
      content={<Content><h3>ประวัติการอัปเดต</h3><p>อัปเดตแล้ว {RELEASES.length} ครั้ง</p><Timeline items={RELEASES.map((release, index) => ({
        color: index === 0 ? "#8B5E3C" : "gray",
        children: <><strong>v{release.version} · {release.title}</strong><div className="date">{release.date}</div><ul>{release.changes.map((change) => <li key={change}>{change}</li>)}</ul></>,
      }))} /></Content>}
    >
      <Button type="text" icon={<InfoCircleOutlined />} aria-label="ดูประวัติการอัปเดต">v{APP_VERSION}</Button>
    </Popover>
  );
}
