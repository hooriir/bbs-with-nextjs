"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

const formSchema = z.object({
  username: z
    .string()
    .min(1, "ユーザー名を入力してください")
    .max(20, "20文字以内です"),

  title: z
    .string()
    .min(1, "タイトルを入力してください")
    .max(50, "タイトルは50文字以内です"),

  content: z
    .string()
    .min(10, "本文は10文字以上で入力してください")
    .max(500, "本文は500文字以内です"),
});

const BugReportForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      username: "",
      title: "",
      content: "",
    },
  });


  const onSubmit = async (
    data: z.infer<typeof formSchema>
  ) => {
    try {
      const response = await fetch("/api/post", {
        method: "POST",
  
        headers: {
          "Content-Type": "application/json",
        },
  
        body: JSON.stringify({
          username: data.username,
          title: data.title,
          content: data.content,
        }),
      });
  
      if (!response.ok) {
        throw new Error("投稿失敗");
      }
  
      alert("投稿成功");
  
      form.reset();
  
    } catch (error) {
      console.log(error);
  
      alert("エラーが発生しました");
    }
  };

  return (
    <div className="flex justify-center p-6">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>BBS投稿作成</CardTitle>

          <CardDescription>
            掲示板に投稿内容を入力してください
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            id="bbs-form"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <Controller
  name="username"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="username">
        ユーザー名
      </FieldLabel>

      <Input
        {...field}
        id="username"
        placeholder="ユーザー名を入力"
        aria-invalid={fieldState.invalid}
      />

      <FieldDescription>
        20文字以内で入力してください
      </FieldDescription>

      {fieldState.invalid && (
        <FieldError errors={[fieldState.error]} />
      )}
    </Field>
  )}
/>
            <FieldGroup>
              {/* タイトル */}
              <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="title">
                      タイトル
                    </FieldLabel>

                    <Input
                      {...field}
                      id="title"
                      placeholder="タイトルを入力"
                      aria-invalid={fieldState.invalid}
                    />

                    <FieldDescription>
                      50文字以内で入力してください
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* 本文 */}
              <Controller
                name="content"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="content">
                      本文
                    </FieldLabel>

                    <InputGroup>
                      <InputGroupTextarea
                        {...field}
                        id="content"
                        rows={10}
                        placeholder="本文を入力してください"
                        className="resize-none"
                        aria-invalid={fieldState.invalid}
                      />

                      <InputGroupAddon align="block-end">
                        <InputGroupText>
                          {field.value.length}/500
                        </InputGroupText>
                      </InputGroupAddon>
                    </InputGroup>

                    <FieldDescription>
                      10文字以上入力してください
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="flex justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
          >
            リセット
          </Button>

          <Button type="submit" form="bbs-form">
            投稿する
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default BugReportForm;